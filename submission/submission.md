# SnowGlobe Agent — Fly.io Hack-mas submission

**Tagline:** Your agent works for you. Your keys never reach it.

## Problem
Personal agents need your email, calendar and accounts to be useful — but an agent holding your API keys is one prompt injection away from leaking everything.

## Solution
SnowGlobe seals the agent inside its own globe (one Fly Machine per user in production). Connectors live in a vault outside the globe. For each job the vault issues a 60-second scoped token; the API key itself never reaches the agent, a prompt, or a log.

## How it works
1. You ask — research, price watch, inbox triage, daily briefing.
2. The vault lends scoped access, never the key.
3. The agent does the work and checks itself against your rules and memory.
4. Proof is sealed — a timestamped trace for every action. Nothing sent or bought without approval.

## Features
Task console (56 labelled sample tasks) · connector vault with scopes and instant pause · action trace + proof log · guardrail tester that blocks key/password/payment requests · teachable memory · daily digest with hours saved.

## Benefits
Hours back every week, zero keys exposed, full proof, one-tap revoke.

## Honest demo note
Working demo, sample data clearly labelled. Live connector calls require the user's own accounts via the vault; no keys are collected in the demo, by design.

Built by Hariom Kushwaha.
