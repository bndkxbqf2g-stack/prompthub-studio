import test from "node:test";
import assert from "node:assert/strict";
import { GitHubClient } from "../src/control/github-client.mjs";

test("GitHub client omits authorization when project access is configured as public-only", async () => {
  let received;
  const client = new GitHubClient({ fetchImpl: async (_url, options) => {
    received = options;
    return new Response("{}", { status: 200 });
  } });

  await client.getRepository("owner/public-project");
  assert.equal(Object.hasOwn(received.headers, "Authorization"), false);
});

test("GitHub client sends only the token explicitly assigned to that client", async () => {
  let received;
  const client = new GitHubClient({ token: "project-read-token", fetchImpl: async (_url, options) => {
    received = options;
    return new Response("{}", { status: 200 });
  } });

  await client.getRepository("owner/private-project");
  assert.equal(received.headers.Authorization, "Bearer project-read-token");
});
