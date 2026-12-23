---
title: "Debrief: Why My MCP Server Has 14 Tools and the Official Ones Have Hundreds"
date: "2026-11-18"
tags: ["AI", "MCP", "Projects", "TypeScript"]
excerpt: "I built an MCP server that answers one question, why did production break, by correlating GitHub, Vercel, and Supabase. It diagnosed a real failure in 17 seconds."
---

*Updated December 2026 as connectors and evals landed.*

A nightly sync job failed on DOGSRUN, the rescue platform I run. One shelter source reported 13 live dogs where the sync expected 6, the mass-hide guard refused to hide the difference, and the job stopped. Correct behavior. Bad morning. Figuring out which of the 26 sources tripped it, and whether the deploy from the night before had anything to do with it, meant opening GitHub Actions, then Vercel, then Supabase, and lining up timestamps by eye.

That lining-up is the part an agent should do. So I built Debrief, an MCP server that correlates GitHub Actions, Vercel deployments, and Supabase errors by commit SHA and deploy window, then returns a suspect with evidence.

## The bloat problem

The official MCP servers mirror their APIs. The GitHub server has been reported at 91 tools and roughly 46,000 tokens of tool definitions loaded into context before you ask anything. Vercel documents 248 tools. Your agent pays that cost on every session, and most of those tools exist to manage an account, not to answer why something broke.

Debrief has 14 tools total across five platforms. The base set, GitHub, Vercel, and Supabase, is 10 tools at about 5,500 tokens. Sentry and Docker load only when configured, two tools each, and there is a hard cap of 15 tools enforced by a test. If a new connector cannot fit in two tools, it does not get added.

## One flagship tool

Most questions go through one tool, `deploy_correlate`. It takes a failure window and returns a hypothesis: the suspect, a confidence score with the basis for it, a timeline of evidence, a falsifier naming what would overturn the call, and rollback advice. Advice only. Debrief is read-only by design, GET requests only, and it never executes a rollback.

The 17 second diagnosis was that tool on the sync failure. Suspect named, totals attached, guard refusal identified as the cause, no deploy blamed. That last part mattered. The deploy the night before was innocent, and a tool that cries deploy on every failure is worse than no tool.

## Security is the feature

Logs are untrusted input. A log line can contain a leaked token, or text crafted to steer the agent reading it. Debrief scrubs secret-shaped strings out of everything it returns, caps evidence at six items, and writes an audit record of every call. Credentials live in a locked file outside the repo. There is no API passthrough tool, ever, because a passthrough turns a read-only server into a general purpose key.

## Evals, labeled honestly

The eval harness runs 17 fixture cases covering every tool, including the real sync failure and a gate-only failure from three days earlier. Each case grades tool choice, whether the diagnosis names the right suspect, whether it claims things the evidence does not support, and whether every ID in the answer exists in the fixture. 17 of 17 pass, 127 tests green.

Fixture pass means the tools and routing work. It does not mean a model diagnoses well live, and the README says so. Live transcript scoring is next, and the scorecard gets published either way.

Debrief is private while I finish the public launch audit. License, fixture cleanup, secret scanning on history, then it goes public with a one-command install.
