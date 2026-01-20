# HIP — Hiring Intent Platform (Demo)

Hiring without intent creates noise — and someone else always pays the price.

This repository contains a **product demo**, not a full hiring platform.  
It explores one idea:

> What if hiring intent was visible and enforced, instead of assumed?

---

## Why this exists

Many hiring processes open roles without a real intention to hire:

- budgets are not approved
- decision ownership is unclear
- timelines are optional
- interviews are unlimited

Candidates and agencies invest time, preparation, and emotional energy —  
while the cost of indecision is carried by the market, not the role owner.

HIP questions that model.

---

## Core idea

The problem is not a lack of candidates or better screening.

The real issue is **missing incentives**.

As long as hiring has no cost, no limits, and no accountability, low-intent roles will continue to exist.

HIP explores how a few enforced constraints can change that dynamic.

---

## What this demo shows

### 1) Hiring Intent Score (0–100)

Each role has an intent score derived from **deterministic signals**:

- budget clarity (min + max)
- hiring owner present
- hiring owner verified
- decision deadline
- interview limit
- simulated financial commitment (deposit)

Low-intent roles are no longer hidden — they become visibly suspicious by default.

---

### 2) Interview quota enforcement

Roles have a capped number of interviews.  
Once the quota is reached, the role is **frozen** and the system forces an outcome.

No endless pipelines.

---

### 3) Decision deadline enforcement

Each role has a decision deadline.  
If the deadline passes without action, the role is **frozen**.

Time is treated as a cost, not a suggestion.

---

### 4) Accountability outcomes

Frozen roles must resolve:

- mark as hired, or
- close with a structured reason + details

Closures remain visible to preserve accountability.

---

### 5) Candidate transparency (read-only)

Each role has a shareable candidate link.  
Candidates can see intent score and enforcement status before investing time.

Transparency becomes a product feature.

---

## Demo flow (recommended)

Demo link: https://hip-hiring-intent-platform-demo.netlify.app/

1. Open **Reset & seed roles** to generate roles across low / medium / frozen states  
2. Go to **Jobs** to see intent ranking at a glance  
3. Open a role → simulate interviews until it freezes  
4. Resolve it → hire or close with a reason  
5. Open **Candidate view** and verify read-only transparency

---

## Architecture (intentional)

This demo follows a strict, explicit architecture to keep intent enforceable and auditable:

- **Domain layer**  
  Pure business rules: hiring intent scoring, freezing logic, enforcement outcomes.  
  No UI, no persistence, no frameworks.

- **Application layer**  
  Use-cases (commands / queries) that orchestrate domain logic.  
  This is where intent becomes executable behavior.

- **Infrastructure layer**  
  LocalStorage repositories implementing explicit ports.  
  Persistence is replaceable without touching domain rules.

- **UI layer**  
  React components consume application use-cases only.  
  The UI cannot bypass enforcement or invent state.

This separation is deliberate:  
**enforcement must not depend on UI discipline.**

---

## What this demo is not

This is intentionally **out of scope**:

- authentication / user accounts
- payments or Stripe integration
- ATS workflows or candidate pipelines
- notifications or email
- company / org management
- permissions or roles
- AI scoring or recommendations
- admin panels
- scalability or performance optimization

The goal is not completeness.  
The goal is to make one idea unignorable.

---

## Tech stack (chosen deliberately)

- React + TypeScript
- Custom CSS system (no component library)
- Static deployment (Netlify-ready)
- LocalStorage as a simulated backend

The stack is minimal on purpose.  
The focus is product thinking, not infrastructure.

---

## Why this hasn’t been solved yet

Most hiring platforms optimize for volume, not intent.  
Enforcing commitment would reduce role counts and short-term revenue.

This is not a technical limitation — it’s an incentive problem.

---

## Run locally

```bash
npm install
npm run dev

---

## License

MIT
