---
title: Job Radar | AI-Assisted Job Search Pipeline
description: A scheduled pipeline I designed and directed, built with Claude agents, that scans 130+ company career portals and job boards each weekday, removes duplicates, scores every posting against my profile and feeds a dashboard with AI tools for interview prep and ATS-style CV review.
pubDate: 2026-11-15
category: AI automation & data pipeline
tags: [Claude agents, LLM, Scheduled tasks, Connectors, JSON database, Prompt design, Human-in-the-loop]
cover: ./evidences/architecture.png
coverAlt: Six-step pipeline diagram from scheduled runs to a scored job dashboard
featured: true
order: 3
---

> Personal project. I defined the problem, the business rules, the data model and every check; the code was written by Claude agents under my direction. The screenshot uses demo data.

## Technical objective

Replace a daily manual search across dozens of job sites with one scheduled pipeline that collects, cleans and scores postings, so I only spend time on the roles worth applying to.

## Case context

Data roles that fit my profile are spread across company career portals (Workday, Greenhouse, Lever and others), job boards and recruiter emails. Checking them by hand every day took hours, postings were duplicated across sites, and many "junior" titles turned out to be senior roles once the full description was read.

## Solution

![Pipeline architecture: schedule, collect, clean and dedupe, score, store, act](./evidences/architecture.png)

1. **Schedule** — a weekday morning run and an evening LinkedIn scan run as scheduled tasks; a button in the dashboard triggers a run on demand.
2. **Collect** — connectors and web search read 130+ company career portals, job boards and recruiter emails. Everything is read-only: the pipeline never applies, logs in or sends messages.
3. **Clean & dedupe** — postings are deduplicated by company, title and link; Senior, Lead and Manager roles are excluded after reading the full description, and postings older than 30 days are dropped unless the match is high.
4. **Score** — an LLM rates each posting high, medium or low against my real stack and targets, and writes the reason and the gaps.
5. **Store** — jobs, searches, monitored companies and the run log live in a JSON database behind the dashboard, together with facts about me that I have confirmed, so every AI step uses the same truth.
6. **Act** — the dashboard filters by recency, match, mode and market, tracks each application's status, prepares interview notes per job, and tailors my CV. A tailored CV is kept only if three ATS-style scanners and a combined score rate it higher than the previous version; otherwise it is reverted and I get questions to answer instead.

![Job Radar dashboard with summary counters, filters and a scored posting (demo data)](./evidences/dashboard.png)

## Tools used

Claude agents and scheduled tasks · Connectors (job boards, Gmail read-only, web search) · LLM scoring and structured prompts · JSON document database · HTML/JavaScript dashboard

## Result

- One daily list of scored postings replaces checking many sites by hand.
- Every posting arrives with a match level, the reason and the skill gaps, so I decide in seconds what to read in full.
- Repeated gaps across postings become a study plan, and each application gets interview prep and an ATS-checked CV.
- Every decision stays human: I review each posting and send every application myself.
