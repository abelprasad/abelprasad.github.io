---
title: "How I Ship With Agents"
date: "2026-10-14"
tags: ["AI", "Workflow", "Agents"]
excerpt: "Plan, build, review, evals, ship, watch, learn. The loop I run with AI agents, the gates at each step, and the proof it survives production."
---

*Updated December 2026 with current proof numbers.*

I build AI tools that hold up in production. Most of the code I ship now is written with agents, and the interesting part is not the writing. It is the loop around the writing, because an agent that produces code fast and wrong is just a faster way to break production.

The loop has seven stages. Each one has an input, an actor, a gate, and an artifact. If a stage cannot name its gate, it is decoration.

## The loop

Plan. Research first, written plan, my approval before code on anything flagship. The artifact is the plan file. The gate is me.

Build. Agents work in isolated worktrees, one task each, small commits that stay green. Commit farming sounds like a joke until you need to bisect. Small meaningful commits, pushed as they land.

Review. Risk-tiered, not line-counted. Machine review on every pull request, a fresh-context reviewer that never wrote the code, my approval scaled by blast radius. The writing agent never approves its own merge. That rule has caught real bugs, including three recommendations in my own audit that would have broken as written.

Evals. Claims get graded. Debrief, my MCP deploy-debug server, has 17 fixture cases covering every tool, and the scorecard labels fixture results as fixture results. A number without its method is marketing.

Ship. Migrations before the code that needs them. Preflight queries before migrations. Production checked after every merge, not after the batch.

Watch. Debrief correlates GitHub, Vercel, and Supabase when something breaks and names a suspect with evidence, a confidence basis, and a falsifier. Seventeen seconds on a real sync failure.

Learn. Incidents become eval cases. Repeated findings become rules. The DOGSRUN alert pipeline was broken from May to December because nothing watched a silent path, so now silent paths get watched. That sentence is a rule because an incident paid for it.

## The feedback arrows are the point

A straight line from plan to ship is a pipeline. The loop earns its name on the way back: review findings return to the builder, blocked claims return to planning, production incidents become eval cases, and eval failures become new rules. Every trip around makes the next trip cheaper.

## Proof, with the open items left in

1,468 dogs live on DOGSRUN across 26 sources and 16 states. Six audit pull requests merged in one night with production up throughout. A 17 second diagnosis on a real failure. 17 of 17 fixture evals, labeled fixture. About 5,500 tokens of tool definitions where the official servers load tens of thousands.

Open items stay on the page too. The missed rescue alerts since May do not come back. Live eval scoring is not done yet. A workflow page that only lists wins is an ad, and I am not selling anything here.

The full diagram lives at [abelprasad.dev/workflow](https://abelprasad.dev/workflow). Hover a stage, read its gate. Then steal the parts that fit your work and skip the rest.
