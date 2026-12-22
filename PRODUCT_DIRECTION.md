# Verbindliche Produktausrichtung

## Zweck und Geltung

Diese Ausrichtung macht die vom Nutzer bestätigte langfristige Richtung von PromptHub Studio für alle Agenten und Modelle verbindlich. Sie steuert Produktentscheidungen, Roadmaps und die Auswahl der nächsten Arbeitspakete. Bei jeder Aufgabe ist sie zusammen mit den zentralen Projektregeln anzuwenden.

Sie konkretisiert die Vision; sie genehmigt keine Infrastrukturänderung, Berechtigungserweiterung, Veröffentlichung, Migration, kostenpflichtige Ressource oder produktive Ausführung. Die bestehende Autoritätsreihenfolge bleibt maßgeblich: `SECURITY_RULES.md`, `CLOUD_COST_RULES.md` und `ACCEPTANCE_CRITERIA.md` haben Vorrang. Danach gilt diese Produktausrichtung vor Architektur- und Entwicklungsplan. Eine ausdrückliche spätere Nutzerentscheidung kann diese Produktausrichtung ändern; ein Modell darf das nicht eigenmächtig tun.

Modelle dürfen technische Details innerhalb des Auftrags selbstständig wählen. Sie dürfen die hier gesetzte Produktstrategie nicht stillschweigend ersetzen, umdeuten oder durch eine eigene Alternative verdrängen. Wo Strategie, Machbarkeit oder Kostenbeleg fehlen, ist ein Vorschlag mit Unsicherheit vorzulegen.

## Nordstern

PromptHub Studio wird zur persönlichen, mobil bedienbaren Entwicklungszentrale des Nutzers. Der Nutzer formuliert ein Ziel in natürlicher Sprache. PromptHub hilft, das zuständige Projekt und seine Regeln zu bestimmen, passende Fähigkeiten und Werkzeuge auszuwählen, einen überprüfbaren Arbeitsplan zu bilden, Arbeit innerhalb der erteilten Berechtigungen auszuführen und Ergebnisse samt Belegen zurückzugeben.

Das System soll mit jeder abgeschlossenen Aufgabe nützlicher werden: bestätigtes Projektwissen, Entscheidungen und belegte Fehlerlösungen sollen später passend wiederverwendbar sein. Es darf Hypothesen nicht als Fakten speichern und keine Freigaben, Sicherheitsgrenzen oder Rechte aus Lernergebnissen ableiten.

## Verbindliche Prinzipien

1. **Privatsphäre zuerst.** Projekte und Entwicklungen bleiben standardmäßig privat. Öffentliche Sichtbarkeit oder Veröffentlichung wird nur für ausdrücklich ausgewählte Projekte und nach Prüfung aller bestehenden Veröffentlichungswege eingerichtet. Eine Sichtbarkeitsänderung erfordert eine eigene Nutzerentscheidung. Vorhandene öffentliche Kopien und Git-Historie lassen sich durch nachträgliche Privatisierung nicht zurückholen.
2. **Autonomie im freigegebenen Rahmen.** Der Nutzer trifft grundlegende Produkt-, Datenschutz-, Kosten- und Berechtigungsentscheidungen. Routinearbeit wie Lesen, Recherche, Planung im Auftrag, isolierte Umsetzung, vorgesehene Prüfungen und Ergebnisdokumentation erfolgt selbstständig, soweit Projektregeln und konkrete Freigaben dies erlauben.
3. **Lernen mit Belegen.** Technische Erkenntnisse werden aus echten Ergebnissen und passenden Prüfungen abgeleitet. Ursachen, Hypothesen, Nutzerberichte und bestätigte Fakten bleiben klar unterscheidbar. Projektwissen bleibt standardmäßig projektbezogen; eine Übertragung zwischen Projekten braucht passende Belege und Kontrolle.
4. **Ressourcenschonung.** Zusätzliche laufende Kosten bleiben bei 0 €. Unbekannte Preise, Kontingente oder Tokenverbräuche werden als unbekannt ausgewiesen und nicht als kostenlos dargestellt. Deterministische Prüfungen gehen unnötigen Modellaufrufen vor.
5. **Astra plant, Luna führt aus.** GPT‑6.3 Astra übernimmt die strategische Konzeption, entwickelt und strukturiert die Phasen, priorisiert Ziele und formuliert den Arbeitsplan. GPT‑6 Luna führt die freigegebenen operativen Arbeiten aus und liefert Belege und offene Punkte an Astra zurück. Diese Aufgabenteilung begründet keine zusätzlichen Berechtigungen und setzt eine verfügbare, tatsächlich gewählte Modellfunktion voraus; eine nicht konfigurierte automatische Modellverteilung darf nicht behauptet werden.

## Zielablauf einer Aufgabe

Für einen Entwicklungsauftrag ist schrittweise auf Folgendes hinzuarbeiten:

1. Ziel, betroffene Projekte und Nutzeranforderungen erfassen; bestätigte Anforderungen von Annahmen trennen.
2. Projektregeln, aktuellen Zustand, relevante Entscheidungen und Fehlerhistorie lesen.
3. GPT‑6.3 Astra entwirft und strukturiert passende Phasen sowie den kleinsten sinnvollen nächsten Schritt.
4. GPT‑6 Luna wählt passende, freigegebene Skills und Werkzeuge, prüft Voraussetzungen und führt nur den genehmigten Umfang in einem isolierten Arbeitsbereich aus.
5. Geeignete Tests, CI und unabhängige Prüfung nach den Projektregeln ausführen; Ergebnisse mit Commit, Zeit und Belegstatus ausweisen.
6. Freigabepflichtige Entscheidungen, unklare Kosten oder fehlende Fähigkeiten offenlegen und an den Nutzer geben.
7. Nachgewiesene Erkenntnisse knapp und projektbezogen dokumentieren, damit die nächste Sitzung sauber fortsetzen kann.

Ein Auftrag ist nicht erfolgreich, bis die vereinbarten Prüfungen und die tatsächlichen Zustandsbelege vorliegen. KI-Selbsteinschätzung allein genügt nicht.

## Fähigkeiten und Skills

- Vorhandene, projektlokale und fest versionierte Skills sind der bevorzugte Ausgangspunkt. `ask-matt` kann als Auswahlhilfe dienen, wenn sein Inhalt und seine tatsächliche Aufrufbarkeit geprüft wurden; eine deaktivierte Modellaufruf-Option darf nicht als automatische Ausführung ausgegeben werden.
- Pro Aufgabe die kleinste passende Skill-Auswahl verwenden. Themaähnlichkeit allein rechtfertigt weder Aktivierung noch Hintergrundaktionen.
- Neue oder externe Skills zuerst recherchieren und bewerten: konkreter Nutzen, vorhandene Überschneidungen, Lizenz, Version, Berechtigungen, ausführbare Skripte und Kosten. Nur geprüft, fest versioniert und innerhalb der Projektregeln übernehmen.
- PromptHub darf neue eigene Skills als überprüfbare Vorschläge aus wiederkehrenden Aufgaben erzeugen. Ein Skill darf seine eigenen Rechte oder die des Systems nie erweitern.

## Wissen und Rollen

Jedes Projekt braucht einen schnell erfassbaren, belegten Stand: aktueller Zustand, Entscheidungen, bekannte Probleme, freigegebene Skills, Fähigkeiten und Grenzen, Roadmap sowie Übergabeinformationen. Vorhandene Dateien bleiben die Quelle der Wahrheit; keine parallelen Dokumente mit demselben Zweck anlegen.

Spezialisierte Rollen wie Architektur, Entwicklung, Fehleranalyse, Qualitätsprüfung, Sicherheit, Recherche, Kostenprüfung und Dokumentation sind Arbeitsweisen, keine Pflicht zu gleichzeitig laufenden Agenten. Rollen werden bedarfsgerecht und vorzugsweise nacheinander eingesetzt. Die bestehende globale Grenze von höchstens zwei aktiven Entwicklungsjobs bleibt unverändert.

## Priorisierung der Entwicklung

Die strategische Reihenfolge lautet:

1. **Verlässlicher Kern:** Authentifizierung, Control Plane, Job-/Lease-Ablauf, Kosten- und Berechtigungsgates sowie die bereits verbindliche Abnahmematrix. Offene Pflichtkriterien zuerst mit Nachweisen schließen.
2. **Ein vollständiger sicherer Entwicklungsablauf:** einen isolierten Auftrag von Erfassung über Ausführung bis Ergebnisprüfung und Wiederaufnahme nachweisen, bevor mehr Autonomie oder weitere Dienste hinzukommen.
3. **Kuratierte Skills und Projektgedächtnis:** vorhandene Skills katalogisieren und aufgabenbezogen auswählen; Projektregeln und belegtes Wissen zuverlässig laden und übergeben.
4. **Sichere Arbeitsumgebungen:** VPS-Runner, sichtbarer Browser und Terminal nur über nachgewiesene, private und begrenzte Schnittstellen integrieren. Live-Beobachtung ist ein Bedienwert; sie ersetzt keine Isolation, Authentifizierung oder Aktionsfreigabe.
5. **Lernen und Ausbau:** Skill-Wirksamkeit anhand beobachtbarer Ergebnisse bewerten, externe Fähigkeiten kontrolliert entdecken und eigene Skills zunächst als Entwürfe vorschlagen.

Die private GitHub-Entwicklung ist ein strategischer Zielzustand. Die Umstellung des bestehenden PromptHub-Repositories und seiner CI-, Pages-, Netlify- oder sonstigen Veröffentlichungswege braucht eine gesonderte Bestandsaufnahme und ausdrückliche Sichtbarkeitsentscheidung. Vor einer Änderung sind Abhängigkeiten und öffentlich vorhandene Kopien zu erfassen; kein Modell darf aus dieser Orientierung heraus das Repository umstellen.

## Grenzen dieser Ausrichtung

Diese Datei ist eine Produktentscheidung, keine pauschale Aktionsfreigabe. Sie autorisiert weder einen neuen Dienst noch eine Veröffentlichung, ein öffentliches oder privates Repository, ein Deployment, eine API-Nutzung, ein Secret, eine Authentifizierungsänderung, einen Kauf oder die Ausführung in einem verbundenen Projekt.

Diese Ausrichtung ändert auch nicht das tatsächlich verfügbare Werkzeugangebot eines Chats. Eine Funktion gilt erst dann als verfügbar, wenn sie in der jeweiligen Laufzeit geprüft wurde. VPS- und Browser-Steuerung muss ausdrücklich auf vorhandenen, privaten Schnittstellen beruhen; sie darf nicht aus einer früheren Sitzung oder Dokumentation abgeleitet werden.

Änderungen an dieser Produktausrichtung benötigen eine ausdrückliche Nutzerentscheidung und einen dokumentierten Änderungsgrund. Agenten sollen Konflikte melden und die bestehende Autoritätsreihenfolge anwenden, statt still eine neue Richtung einzuführen.
