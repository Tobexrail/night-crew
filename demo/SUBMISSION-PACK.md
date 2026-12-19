# Night Crew — Demo + Submission Pack (qualifying finish check 19 Dec 2026, qualifying run complete 10:03 WAT)
Status: PREP ONLY. Nothing submitted/posted without Tobex approval. Deadline Wed 23 Dec 19:29 WAT.
Repo: https://github.com/Tobexrail/night-crew · Licence MIT · Solo: Toba Apanisile (@tobexrail)

## Qualifying run (VERIFIED 19 Dec 10:13 WAT finish check)
- Log: runs/qualifying-run.log — start 2026-12-19T02:33:29Z (03:33 WAT),
  complete 2026-12-19T09:03:34Z (10:03 WAT), span 6h30m05s (>= 6h).
- 28 cycles (every ~15m), max gap between timestamped lines 15.48m (no gap > 20m).
- State runs/qualifying-state.json: cycle 28, done 0, reverted 0, needsHuman 0,
  queue empty (Planner queued 0 every cycle). Honest: this run proves the
  unattended 6h+ span/heartbeat/checkpointing, not new fixes; fix + pull-the-plug
  evidence is the earlier runs/night-crew.log (see gap 2 below).
- Report runs/qualifying-report.md regenerated at finish check; tests 4/4.
- Launcher cron disabled after final cycle. Nothing submitted without Tobex approval.

## Honest gaps to close before submit (do not fake)
1. SonarQube Cloud gate: repo log/report currently say "tests (SonarQube not configured)".
   Verify SonarCloud project + gate PASSING on main, paste project URL below. If not green, do not claim it.
2. Run log (VERIFIED 19 Dec 01:30 WAT finish check): attempt 1 started 18 Dec 16:34 WAT,
   last heartbeat 16:59 WAT, then VM death. Resumed from checkpoint 18:07 WAT; watchdog
   resumed again 18:51, 19:22, 19:52, 21:52 and 23:22 WAT after further VM deaths.
   "run complete" 19 Dec 00:52 WAT. Cycles 18 total (cycle 1 = pre-run test), 2 done
   (docs-start, hygiene-sonar-key), 0 reverted, 0 needs-human, queue empty.
   HONEST LIMIT: wall time resume->complete is 6h44m, but the run was NOT continuous;
   proven heartbeat-to-heartbeat span is ~4h24m and exact death times are unknown,
   so do NOT claim 6h continuous/active without Tobex deciding how to present/re-run.
3. Tirion fix evidence: code fixes route to `tirion --prompt` (src/fixer.js); the 2 completed
   items were deterministic docs/hygiene fixes. Demo must show a real Tirion invocation or say so plainly.
4. Omega evidence: omega-agent.json AgentSpec + agent roles in src/; show spec + log handoffs, no staged claims.

## Demo video script (≤3:00, landscape 1080p, captions bottom, watermark if terms permit)
- 0:00–0:20 HOOK (screen: repo + morning report)
  VO: "Every team has a backlog of small fixes nobody gets to. Night Crew is the repo
  that fixes itself overnight — and proves it in the morning."
- 0:20–0:50 BUILT WITH TIRION (terminal: tirion --version, fixer.js prompt line)
  VO: "Built with Tirion as the main build tool. Every code fix is handed to Tirion
  headless with a tight, single-issue prompt — minimal change, run the tests."
- 0:50–1:20 OMEGA CREW (omega-agent.json + src/ roles diagram)
  VO: "Five Omega agents share the night: Scout reads SonarQube issues and docs drift,
  Planner ranks by severity and risk, Fixer calls Tirion, Verifier runs tests and checks
  the SonarQube quality gate, Reporter writes the honest morning report."
- 1:20–1:50 FIX → GATE (log lines: Scout → Planner → Fixer → Verifier PASS; SonarCloud gate page)
  VO: "Nothing is kept unless tests pass and the quality gate stays green. Red means
  revert, and the log says why. [Insert final done/reverted counts from the real log.]"
- 1:50–2:20 PULL-THE-PLUG (COPY of repo / short run, never kill qualifying run)
  VO: "Kill it mid-job. Restart it. State checkpoints after every item, so it resumes
  from the saved step and never redoes finished work."
  Show: kill, state.json done list, restart, done items skipped in log.
- 2:20–2:45 MORNING REPORT (MORNING-REPORT.md scroll)
  VO: "An overnight run, timestamped in runs/ — including every restart. The morning report lists what was
  done, what was reverted, and what needs a human. No fake gate claims — if SonarQube
  isn't configured, it says so."
- 2:45–3:00 CLOSE (repo URL end card + tobexrail credit)
  VO: "Night Crew. Leave it running tonight; read the truth in the morning."

### Capture list (assets)
- [ ] Terminal: tirion --version; omega-agent.json; src/fixer.js prompt
- [ ] runs/night-crew.log full scroll (final, complete 19 Dec 00:52 WAT) + run-manifest.json
- [ ] SonarCloud project gate page (only if genuinely PASSING)
- [ ] Pull-the-plug on a copy: kill → state.json → restart → skip-done log lines
- [ ] MORNING-REPORT.md final version; GitHub repo + issues #1–5
- [ ] End card: Night Crew · github.com/Tobexrail/night-crew · tobexrail

## Submission fields (draft, fill bracketed items after finish check)
- Project name: Night Crew — the repo that fixes itself overnight
- Tagline: Omega agents scout SonarQube issues, hand every fix to Tirion, and keep
  nothing unless tests + the SonarQube quality gate stay green.
- Description: Night Crew is an unattended overnight maintenance crew for a public repo.
  Scout polls SonarQube Cloud issues plus docs drift and repo hygiene; Planner ranks safe
  fixes by severity/risk; Fixer hands every code fix to Tirion headless (`tirion --prompt`,
  single-issue, minimal change); Verifier runs tests and re-checks the SonarQube quality
  gate, reverting on red; Reporter writes an honest morning report (done / reverted /
  needs-human). State checkpoints after every item, so killing it mid-job and restarting
  resumes without redoing finished work. Deterministic checks do the cheap work first;
  model calls are reserved for classification and fixes, keeping it free-tier safe.
  Honest by design: if SonarQube is not configured, the report says so instead of
  claiming a gate pass.
- Tools used: Tirion (main build tool + fixer), Omega by Future AGI (agent spec/roles),
  SonarQube Cloud (quality gate), Node.js. [List any other tools honestly per rules.]
- GitHub repo: https://github.com/Tobexrail/night-crew
- SonarQube project: [PASTE URL after verifying gate PASSING on main]
- Run log: runs/qualifying-run.log in repo [QUALIFYING: 19 Dec 03:33–10:03 WAT, span 6h30m05s, 28 cycles, max gap 15.48m, done 0 / reverted 0 / needsHuman 0, queue empty] + runs/night-crew.log [earlier fix/pull-the-plug evidence: 18 cycles, 2 done, run complete 19 Dec 00:52 WAT — NOT continuous, see honest limit above]
- Demo video: [PASTE ≤3min URL after Tobex approves final cut]
- Morning report: runs/qualifying-report.md (qualifying) + MORNING-REPORT.md (earlier fix run) in repo

## Feedback form draft (Tirion + Omega — honest, specific)
Tirion: Headless `tirion --prompt` made it easy to hand a single SonarQube issue to the
fixer from an unattended agent loop. What would help: structured JSON output (files
changed, tests run, exit reason) so an orchestrator can verify/revert without parsing
prose, and a documented free-tier/model-key setup path for hackathon users.
Omega: The AgentSpec model mapped cleanly onto a multi-role crew (Scout/Planner/Fixer/
Verifier/Reporter) with checkpointed state on disk, which made pull-the-plug resume
natural. What would help: a first-class long-run/heartbeat example (6h unattended,
timestamped log) and clearer guidance on budget-capping model calls in overnight runs.
Both: The together-story is the win — Omega reading SonarQube results and handing fixes
to Tirion, gated by SonarQube, is a workflow a real team could leave running.

## Social drafts (Tobex posts himself; X ≤280 chars)
X draft (count before posting, tag per rules): "🌙 Night Crew: the repo that fixes
itself overnight. Omega agents scout SonarQube issues, Tirion fixes them, nothing
merges unless the quality gate stays green. Overnight run, honest morning report.
github.com/Tobexrail/night-crew #NightShift"
LinkedIn draft: Night Crew — built for WeMakeDevs Night Shift with Tirion + Omega,
gated by SonarQube Cloud. Five agents (Scout, Planner, Fixer, Verifier, Reporter)
run unattended overnight, checkpoint after every item, survive a pull-the-plug
kill, and hand over an honest morning report. Repo: github.com/Tobexrail/night-crew
[Tag Sonar / Future AGI / WeMakeDevs per rules; add demo link when live.]

## Submit-day checklist
- [x] Finish check 19 Dec 01:30 WAT: earlier run complete 00:52 WAT (not continuous — see honest limit), report regenerated, tests 4/4, log/report pushed
- [x] Qualifying finish check 19 Dec 10:13 WAT: span 6h30m05s, 28 cycles, max gap 15.48m, done/reverted/needsHuman 0/0/0, tests 4/4, qualifying report regenerated, launcher disabled
- [ ] SonarCloud gate PASSING on main verified + URL pasted above
- [ ] Demo video ≤3min approved by Tobex, uploaded, URL pasted above
- [ ] Feedback form answers pasted from draft (edit to match real experience)
- [ ] X + LinkedIn posts approved by Tobex (he posts)
- [ ] Tobex final go-ahead → submit well before Wed 23 Dec 19:29 WAT
