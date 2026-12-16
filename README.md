<p align="center">
  <img src="assets/portfolio-image.png" alt="AI Inbound Dispatch Agent: website, Retell AI voice agent, n8n workflow and Google Sheets call log" width="100%">
</p>

# AI Inbound Dispatch Agent with Emergency Escalation

A portfolio project: an AI voice receptionist for a fictional home-services company (plumbing, heating and cooling) that answers every call, escalates emergencies to the on-call technician, books routine jobs, and logs every call.

**Video walkthrough:** [Watch on Loom](https://www.loom.com/share/9ef525e7ceb4497fb5aca5bbfed7be0a)
**Live site:** [retell-n8n-inbound-dispatch-agent.vercel.app](https://retell-n8n-inbound-dispatch-agent.vercel.app)
**Case study:** [Case-Study.pdf](case-study/Case-Study.pdf)

**Status:** website, Retell voice agent, backend and n8n workflow are built (browser calls). Import the workflow from [`n8n/dispatch-call-logger.json`](n8n/dispatch-call-logger.json).

## What it will do

1. Answer the call and collect name, address, issue and urgency.
2. **Emergency:** tell the caller the on-call technician is being alerted, take a callback number, and flag the call urgent. The technician is alerted by n8n (email or Slack). Calls run in the browser, so there is no live phone transfer.
3. **Routine request:** offer a free slot and book it.
4. After the call, a post-call webhook sends the call data to a backend that logs it and triggers an email summary.
5. Handle edge cases: after-hours calls, wrong numbers, interruptions, and failed webhooks (retry with duplicate check).

## Architecture (planned)

```
Caller (browser web call)  ->  Retell AI voice agent
                          |-- tool calls ----------->  FastAPI service (check slot, book, log)
                          '-- post-call webhook ----->  FastAPI  ->  n8n (self-hosted, Docker)
                                                                       |-- call log (Google Sheets or Airtable)
                                                                       |-- email summary
                                                                       '-- urgent alert to on-call technician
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
cp env.example .env   # then fill in the two public values below
npm run dev
```

`VITE_RETELL_PUBLIC_KEY` is a Retell public (browser) key limited to your allowed domains. `VITE_RETELL_AGENT_ID` is the agent ID. Neither is a secret API key. Without them the talk buttons fall back to an animation preview.

## Notes

- Portfolio project. The company, calls and bookings are illustrative.
- The "Talk to dispatch" buttons start a live browser call with the Retell agent. Calls are capped at 3 minutes in the page.

Built by Muhammad Mohsin, AI Automation Engineer.
