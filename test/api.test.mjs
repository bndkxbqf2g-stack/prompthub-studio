import test from "node:test";
import assert from "node:assert/strict";
import { readConfig } from "../src/config.mjs";
import { LocalAuth } from "../src/auth/github-oauth.mjs";
import { createControlPlane } from "../src/control/index.mjs";
import { createHttpServer } from "../src/api/server.mjs";
import { createRequestHandler } from "../src/api/handler.mjs";

async function withServer(callback) {
  const config = readConfig({ NODE_ENV: "test", PROMPTHUB_MODE: "memory", AUTH_MODE: "local", PROMPTHUB_ALLOWED_PROJECTS: "demo", CODEX_ARGS_JSON: '["exec","--","$PROMPTHUB_PROMPT"]' });
  const server = createHttpServer({ config, controlPlane: createControlPlane(config), auth: new LocalAuth() });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  try {
    return await callback(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("PWA/API vertical slice creates and displays real job states", async () => {
  await withServer(async (base) => {
    const health = await fetch(`${base}/healthz`);
    assert.equal(health.status, 200);
    const healthPayload = await health.json();
    assert.equal(healthPayload.runner_inbound_port, false);
    assert.equal(healthPayload.runner_status, "not_observed");
    assert.equal(healthPayload.runner_configured, false);
    const pwa = await fetch(`${base}/`);
    assert.equal(pwa.status, 200);
    assert.match(pwa.headers.get("content-security-policy"), /script-src 'self'/);
    const pwaHtml = await pwa.text();
    assert.match(pwaHtml, /apple-touch-icon/);
    assert.match(pwaHtml, /regression-test-request\.js/);
    const regressionRequest = await fetch(`${base}/regression-test-request.js`);
    assert.equal(regressionRequest.status, 200);
    assert.match(regressionRequest.headers.get("content-type"), /javascript/);
    assert.match(await regressionRequest.text(), /PromptHubRegressionTestRequest/);
    const serviceWorkerClient = await fetch(`${base}/service-worker-client.mjs`);
    assert.equal(serviceWorkerClient.status, 200);
    assert.match(serviceWorkerClient.headers.get("content-type"), /javascript/);
    assert.match(await serviceWorkerClient.text(), /registerServiceWorker/);
    const manifest = await (await fetch(`${base}/manifest.webmanifest`)).json();
    assert.equal(manifest.icons[0].src, "./app-icon-source.png");
    const icon = await fetch(`${base}/app-icon-source.png`);
    assert.equal(icon.status, 200);
    assert.equal(icon.headers.get("content-type"), "image/png");
    assert.deepEqual([...new Uint8Array(await icon.arrayBuffer()).slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
    const create = await fetch(`${base}/api/jobs`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: "Build a demo", project: "demo" }) });
    assert.equal(create.status, 201);
    const created = (await create.json()).job;
    assert.equal(created.status, "queued");
    const list = await fetch(`${base}/api/jobs`);
    assert.equal((await list.json()).jobs[0].status, "queued");
  });
});

test("approval endpoint requires the explicit human decision", async () => {
  await withServer(async (base) => {
    const create = await fetch(`${base}/api/jobs`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: "Review before execution", project: "demo", requiresApproval: true }) });
    const created = (await create.json()).job;
    const approve = await fetch(`${base}/api/jobs/${created.id}/approve`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ decision: "approve" }) });
    assert.equal(approve.status, 200);
    assert.equal((await approve.json()).job.status, "queued");
  });
});

test("automation approval execution stays blocked when quota evidence is unavailable", async () => {
  const config = readConfig({ NODE_ENV: "test", PROMPTHUB_MODE: "memory", AUTH_MODE: "local" });
  let gateChecks = 0;
  let decisions = 0;
  let resumes = 0;
  const handler = createRequestHandler({
    config,
    controlPlane: createControlPlane(config),
    auth: { async getSession() { return { user: { login: "allowed-user" }, provider: "github" }; } },
    approvalManager: {
      async decide() { decisions += 1; return { id: "approval-1", status: "rejected" }; },
      async resume() { resumes += 1; return { id: "approval-1", status: "succeeded" }; },
    },
    jobAdmissionGate: {
      async check() {
        gateChecks += 1;
        return { status: "unknown", allowed: false, reason: "quota_status_unavailable", source: "unavailable" };
      },
    },
  });

  const approve = await handler(new Request("https://prompthub.example/api/automation/approvals/approval-1/decision", {
    method: "POST",
    headers: { "content-type": "application/json", "idempotency-key": "approval-decision-1" },
    body: JSON.stringify({ decision: "approve" }),
  }));
  assert.equal(approve.status, 503);
  assert.equal((await approve.json()).error, "job_admission_paused");

  const resume = await handler(new Request("https://prompthub.example/api/automation/approvals/approval-1/resume", { method: "POST" }));
  assert.equal(resume.status, 503);
  assert.equal((await resume.json()).error, "job_admission_paused");
  assert.equal(gateChecks, 2);
  assert.equal(decisions, 0);
  assert.equal(resumes, 0);
});

test("OAuth callback handler rejects an external redirect from an auth adapter", async () => {
  const config = readConfig({ NODE_ENV: "test", PROMPTHUB_MODE: "memory", AUTH_MODE: "local" });
  const handler = createRequestHandler({
    config,
    controlPlane: createControlPlane(config),
    auth: {
      async callback() { return { redirectTo: "//attacker.example/phishing", cookie: "prompthub_session=opaque" }; },
    },
  });
  const response = await handler(new Request("https://prompthub.example/auth/github/callback?code=code&state=state", {
    headers: { cookie: "prompthub_oauth_state=state" },
  }));
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "/");
});
