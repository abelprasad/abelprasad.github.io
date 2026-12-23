---
title: "Our Rescue Alerts Were Broken Since May and Nobody Knew"
date: "2026-12-23"
tags: ["DOGSRUN", "Postgres", "Production"]
excerpt: "An audit found DOGSRUN's alert pipeline had sent nothing since May 13. The API returned 200 the whole time. Here is how a database constraint ate seven months of alerts."
---

DOGSRUN matches shelter dogs to rescues and sends alerts when a dog fits what a rescue is looking for. In December I audited the platform end to end. One finding stopped me: the alerts table had 198 sent rows, and none of them were newer than May 13.

Seven months. The site stayed up, dogs kept syncing, 1,468 live across 26 shelter sources in 16 states. The one feature that tells a rescue "this dog needs you" had been failing quietly the whole time.

## How it failed

A database constraint rejected the alert status values the code tried to write. The insert failed, the error got swallowed, and the API returned 200. From the outside, everything looked healthy. No crash, no error page, no alert about the alerts.

That is the worst failure shape there is. A loud failure gets fixed in a day. A silent one gets fixed whenever somebody goes looking, and I only went looking because I scheduled an audit.

## The audit

The audit covered the whole platform: browser write policies a signed-in user could abuse, a documented dry-run flag that still wrote to the database, a sync guard that could lock itself against a stale baseline, seed scripts that could hit production. Six pull requests came out of it. Each one got machine review, a fresh-context reviewer that never wrote the code, and CI before merge. The database migrations went in before the code that depended on them, in order, with read-only preflight queries first.

All six merged on December 23. Production stayed up through every one.

## What the fix does not do

The missed alerts do not come back. A dog that matched a rescue in August needed that rescue in August. The fix stops the bleeding, and there is a decision still open about sending a catch-up digest, knowing it arrives months late for the dogs in it. I would rather say that plainly than call the incident closed.

## What changed in how I work

Two rules came out of this. First, a 200 response proves nothing about the write behind it, so alert sends now get verified against the database state, not the API response. Second, silent paths get watched. Debrief, the MCP server I built this month, exists partly because of failures like this one. It correlates a failure across GitHub, Vercel, and Supabase and names a suspect with evidence. The audit found this bug by reading code. Next time I want the system to surface it the week it breaks.

If you run something people depend on, go check the feature nobody complains about. Silence is not the same as working.
