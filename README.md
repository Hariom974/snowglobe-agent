# SnowGlobe Agent

**Your agent works for you. Your keys never reach it.**

A personal agent sealed in its own globe, built for Fly.io Hack-mas by Hariom Kushwaha.

## The problem
Personal agents are powerful — and terrifying. To be useful they need your email, calendar and shopping accounts. The moment an agent holds your API keys, one prompt injection can leak everything.

## How it works
1. **You ask** — one tap, plain words.
2. **The vault lends access** — connectors live in a vault outside the globe. The agent receives a 60-second scoped token for one job. The API key never leaves the vault, never enters a prompt, never appears in a log.
3. **The agent works** — research, price watches, inbox triage, daily briefings.
4. **Proof is sealed** — every action lands in a timestamped proof log. Nothing is sent or bought without your approval.

In production, each user's globe is one Fly Machine: isolated, always-on for watches and briefings, and disposable. The vault brokers every connector call, so revoking access is one tap and takes effect instantly.

## Features
- Task console: research, price watch, inbox triage, daily briefing (56 labelled sample tasks in this demo)
- Connector vault with per-connector scope, pause/reconnect, call counts
- Action trace + proof log for every run, copyable
- Guardrail tester: keys, passwords, payments and rule-breaking requests are blocked inside the globe
- Memory: teach preferences, forget anything in one tap
- Daily digest: tasks handled, hours saved, copyable

## Honest status
This is a working demo with clearly labelled sample data. The console, vault, guardrails, memory, trace and digest all run for real in the browser. Live connector calls need the user's own accounts connected through the vault — no keys are collected in this demo, by design.

## Run it
```bash
npm install
npm run dev
npm test
npm run build
```
