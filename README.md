# 🌙 Night Crew

**The repo that fixes itself overnight.** Built for WeMakeDevs Night Shift with **Tirion** (main build tool, by Sonar) + **Omega** agents (Future AGI), gated by **SonarQube Cloud**.

## How it works
Scout (SonarQube issues + docs drift) → Planner (rank by severity/risk) → Fixer (every code fix handed to `tirion --prompt` headless) → Verifier (tests + SonarQube quality gate; revert if red) → Reporter (honest morning report). State checkpoints after every item, so kill it mid-job and restart: it resumes without redoing finished work.

## Run
- `npm test`
- `npm run once`
- `npm start`  (6h unattended, cycle every 25m; HOURS/CYCLE_MINUTES to override)
- `npm run report`
- `npm run pull-plug`

## Config (env, never commit secrets)
SONAR_TOKEN, SONAR_PROJECT, TIRION_BIN. Without SonarQube configured it still runs local checks + tests and says so in the report — no fake gate claims.

## Tools used
Tirion CLI (main build tool + fixer), Omega (agent runtime/spec in omega-agent.json), SonarQube Cloud (quality gate), Node.js. Other tools listed honestly per hackathon rules.

MIT licence.

- `npm run start`
