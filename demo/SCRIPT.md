# Demo ≤3min
0:00 problem · 0:20 Tirion building Night Crew · 0:50 Omega crew roles · 1:20 SonarQube issue → Tirion fix → gate green · 1:50 pull-the-plug kill + resume · 2:20 morning report · 2:45 close

## Pull-the-plug prep (18 Dec run)
- Checkpoint: state.json saved after every item + heartbeat each cycle; runs/run-manifest.json has pid/start/end.
- Demo: `kill $(cat runs/night-crew.pid)` mid-run, show state.json cycle/done, restart `HOURS=6 CYCLE_MINUTES=25 npm start` — done items skipped, log resumes in runs/night-crew.log.
- Do NOT demo-kill the qualifying 6h run itself; use a copy/short HOURS run for the video, keep qualifying log continuous.
