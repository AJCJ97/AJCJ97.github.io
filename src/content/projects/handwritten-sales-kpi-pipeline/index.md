---
title: Handwritten Sales Sheets to KPI Reporting Pipeline | Independent Project for a Small Business
description: Weekly Python pipeline that turns photos of handwritten production and sales sheets into validated data, a reconciliation audit and week-over-week KPIs in Google Sheets and Looker Studio, for a non-technical owner.
pubDate: 2026-10-01
category: Data pipeline & reporting
tags: [Python, Gemini API, Pydantic, Google Sheets, Looker Studio, GitLab]
cover: ./evidences/cover.png
coverAlt: Six-step pipeline diagram from handwritten sheet photos to a Looker Studio report
featured: true
order: 1
---

> Independent project for a real client, a small business. Its name, products, figures and source code are kept private; the code shown below is simplified.

## Technical objective

Turn photos of handwritten weekly sheets into clean, validated data and a short weekly report the owner can read without new software.

## Case context

The business records production and sales by hand. Each week, for every product and operating day, the sheet holds four numbers: **production (P)**, **sales (V)**, **leftovers (S)** and **waste (B)**. Nobody had time to type the sheets up, so there was no clear view of revenue, waste or which products sell best. The owner is not technical and only needs answers, not a tool to learn.

## Solution

![Pipeline architecture: photos, Gemini API extraction, Python cleaning, review sheet, weekly audit and KPIs, Looker Studio](./evidences/architecture.png)

1. **Extract** — each photo is sent to the Gemini API with a prompt that states the sheet's rules (operating days, what P/V/S/B mean, how to read crossed-out numbers). A Pydantic model is passed as the response schema, so the output is typed JSON that is validated before use.
2. **Clean & match** — product names are normalized (accents, case, frequent handwriting typos, plurals), then matched against the catalog: exact match first, then alias, then similarity with a 0.80 threshold. Rows that don't match clearly are flagged for review, not corrected silently.
3. **Enrich** — each row is joined to a price catalog kept in Google Sheets to compute revenue. Column names in the catalog are matched flexibly, so small edits by the owner do not break the run.
4. **Validate** — inventory rules act as a safety net: sales can never exceed production, and if everything produced went to waste, sales are set to zero. Uncertain rows are flagged to a human review sheet before anything reaches the dashboard.
5. **Load for review** — rows are appended to an 11-column review sheet in Google Sheets, where I check them before they reach the report, because handwriting OCR can still misread a digit.
6. **Audit and report** — a weekly summary compares the current ISO week with the previous one and checks the reconciliation rule **production = sales + leftovers + waste**. Mismatches are counted and flagged in the report. Processed photos move to a separate folder, so each run only picks up new sheets.

![One product-day followed from the handwritten sheet to Gemini JSON, cleaning and matching, the review sheet and the weekly audit](./evidences/data-flow.png)

```python
# Simplified schema: Gemini returns JSON that must match it
class RegistroDiario(BaseModel):   # one product, one day
    dia: str
    fecha: str                     # YYYY-MM-DD
    produccion: int                # P
    venta: int                     # V
    sobrante: int                  # S
    merma: int                     # B

class ProductoItem(BaseModel):
    nombre_producto: str
    registros: list[RegistroDiario]

class ControlSemanal(BaseModel):   # one weekly sheet
    fecha_inicio: str
    fecha_fin: str
    productos: list[ProductoItem]
```

```python
# Reconciliation audit: production must equal sales + leftovers + waste
df["Suma_Salidas"] = df[col_venta] + df[col_sob] + df[col_merma]
descuadres = df[(df[col_prod] > 0) & (df[col_prod] != df["Suma_Salidas"])]
```

## Tools used

Python (Gemini API via google-genai, Pydantic, pandas, gspread, Pillow) · Google Sheets · Looker Studio · GitLab · AI-assisted development (Claude)

## Result

- A weekly batch run replaces manual transcription of the sheets.
- The summary reports **revenue, % change vs. the previous week, waste in units and as a rate, the top 3 products by units and by revenue, and the audit status**.
- The owner reads it in a two-column Looker Studio table (metric / result), with no login or new software.
- Every OCR row passes a human check before it is reported, and the reconciliation rule surfaces sheets that do not add up.
- KPI formulas, built with AI assistance, were validated against the business's accounting reports.
