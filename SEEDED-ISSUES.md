# Seeded real issues for the overnight run
Created during the hackathon window; each is a genuine improvement Night Crew/Tirion will attempt, verify, and log honestly (keep only if tests + Sonar gate stay green):
1. Scout: surface npm audit/outdated findings alongside Sonar issues.
2. Reporter: add HTML morning-report page next to the markdown.
3. Verifier: record Sonar gate status before AND after each fix in the log.
4. Planner: effort estimate per item; skip high-risk items to needs-human.
5. CLI: `--dry-run` flag that plans without fixing.
