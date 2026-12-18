# 6-hour unattended run prep
- Tools: Tirion 0.5.0.983 (~/.local/bin/tirion), Omega 1.5.0 (AgentSpec: omega-agent.json), Node >=22.18.
- Env (never commit): SONAR_TOKEN, SONAR_PROJECT=tobexrail_night-crew, TIRION_BIN, free Gemini/OpenRouter key via secure capture.
- Command: `HOURS=6 CYCLE_MINUTES=25 npm start` — timestamped log in runs/, checkpoint state.json after every item.
- Pull-the-plug: kill mid-cycle, restart `npm start`; done items are skipped from checkpoint.
- After: `npm run report`, commit runs/ log + MORNING-REPORT.md, verify Sonar gate green on main.
