---
title: AI Engineering Assistant with MCP | Jira, GitLab, Confluence & Slack
description: At work, I connected Claude to our team's tools through connectors and a local MCP server for the internal GitLab, so engineers can ask for sprint status or a ticket brief in plain English, with read-only guardrails and human confirmation before any change.
pubDate: 2026-10-15
category: AI applications & integrations
tags: [Claude, MCP, Tool-calling, Jira, GitLab, Confluence, Slack, Prompt design, Guardrails]
cover: ./evidences/architecture.png
coverAlt: Six-step diagram of a Claude assistant calling Jira, GitLab, Confluence and Slack through connectors and an MCP server
featured: true
order: 4
---

> Built in my current role for a CRM team at a global consumer brand. The client's name, internal data and screenshots are omitted for confidentiality.

## Technical objective

Give engineers one place to ask about sprint status and ticket context, pulling answers from several enterprise systems through tool-calling, without giving an AI write access or sensitive data.

## Case context

Before starting a ticket, context was spread across Jira, Confluence pages, GitLab merge requests, Slack threads and shared documents. Gathering it took manual searching across tools, and sprint status updates meant reading many tickets one by one.

## Solution

![Assistant architecture: ask, connect, call tools, reason, guardrails, output](./evidences/architecture.png)

1. **Ask** — the engineer asks in plain English inside a Claude Project that holds the team's context and working rules, for example "What's blocking this sprint?" or "Brief me on this ticket".
2. **Connect** — connectors give the assistant access to Jira, Confluence, Slack and Google Drive. For the internal GitLab, I set up a local **MCP (Model Context Protocol) server** that exposes it as tools, running over stdio with a personal access token.
3. **Call tools** — the model chooses which tools to call (search issues, read a ticket, list merge requests, read documentation) and combines the results into one answer.
4. **Reason** — it summarizes sprint status (done, in progress, blocked, owners) or analyzes a ticket: scope, acceptance criteria, related merge requests and docs, and a draft plan before coding starts.
5. **Guardrails** — access is read-only by default; any write requires explicit confirmation, passwords and customer data are never shared with the AI, and every output is reviewed before it is used.
6. **Output** — a sprint status summary for stand-ups and a ticket brief with context and next steps.

## Key concepts

- **MCP** is an open standard that connects AI assistants to external systems. A *server* exposes a system as *tools* (actions) and *resources* (data); the *host* application runs the model and calls them.
- **Tool-calling** lets the model decide which system to query, instead of the user searching each tool by hand.
- **Human-in-the-loop guardrails** keep the assistant safe in an enterprise setting: least privilege, read-only defaults and approval before any write.

## Tools used

Claude (Projects, connectors) · Model Context Protocol (local server, stdio) · Jira · GitLab · Confluence · Slack · Google Drive

## Result

- Engineers get sprint status and ticket context from one question instead of searching across five tools.
- Work starts from a structured brief with acceptance criteria, related merge requests and a plan.
- The assistant runs with least privilege: it reads, and it changes nothing without a person's approval.
