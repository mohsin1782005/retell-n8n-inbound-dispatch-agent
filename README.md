# AI Inbound Dispatch Agent with Live Transfer

A portfolio project: an AI voice receptionist for a fictional home-services company (plumbing, heating and cooling) that answers every call, sends emergencies to a live on-call engineer, books routine jobs, and logs every call.

**Status:** website complete. Voice agent, backend and automation are in progress (see the plan below).

## What it will do

1. Answer the call and collect name, address, issue and urgency.
2. **Emergency:** transfer the call live to an on-call number. If nobody answers, take a message and flag it urgent.
3. **Routine request:** offer a free slot and book it.
4. After the call, a post-call webhook sends the call data to a backend that logs it and triggers an email summary.
5. Handle edge cases: after-hours calls, wrong numbers, interruptions, and failed webhooks (retry with duplicate check).

## Architecture (planned)

```
Caller / website  ->  Retell AI voice agent
                          |-- tool calls ----------->  FastAPI service (check slot, book, log)
                          |-- live transfer -------->  on-call phone number
                          '-- post-call webhook ----->  FastAPI  ->  n8n (self-hosted, Docker)
                                                                       |-- call log (Google Sheets or Airtable)
                                                                       '-- email summary
```

## Tech stack

| Layer | Tool |
|---|---|
| Voice agent | Retell AI |
| Backend tools and webhook | Python, FastAPI |
| Automation | n8n (self-hosted with Docker) |
| Data | Google Sheets or Airtable |
| Website | React, Vite, Framer Motion |

## Repository layout

```
website/   React source for the clinic-style marketing site and live dispatch board
```

More folders (`backend/`, `n8n/`, `docs/`) will be added as each part is built.

## Run the website

```bash
cd website
npm install
npm run dev
```

## Notes

- Portfolio project. The company, calls and bookings are illustrative.
- The "Talk to dispatch" buttons currently run an animation only. The live voice connection is added in a later step.

Built by Muhammad Mohsin, AI Automation Engineer.
