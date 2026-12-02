# Delfia Putri Yanda, S.Sos. — Supply Chain Automation, Operations & Project Management Portfolio (2026)

- **Location:** Jakarta, Indonesia (GMT+7)
- **Email:** delfiaputri4@gmail.com
- **WhatsApp:** +62 896-4710-1169 (`https://wa.me/6289647101169`)
- **LinkedIn:** `https://linkedin.com/in/delfiaayanda`
- **Languages:** Bahasa Indonesia (Native) | English (C2 Proficient — EF SET 73/100)

---

## Executive Summary

Supply Chain Operations, Automation, and Project Management professional with **3+ years of experience** spanning retail inventory control (**1,957 retail stores**), Python/SAP/Tableau workflow automation, government internal audit, and multi-stakeholder program governance. Proven track record of building automated data pipelines (**87/87 QA tests passed**), uncovering **48,500 units** of recoverable sales opportunity via multi-echelon stock rotation, managing **30–120+ daily audit documents**, and maintaining **98%+ KPI performance** across **2,400+ operational cases**.

---

## Flagship Automation & Supply Chain Projects

### 1. SAP Stock Report & SCM Allocation Mail Automation
- **Stack:** Python, SAP MM/STO (`ZMEE013UN`), Outlook Integration, `.xlsx` Schema Extraction
- **Scope:** Automated daily principal allocation email ingestion, duplicate detection, and SAP Stock Transport Order (`SLOC 1005` MDC &rarr; `SLOC 1001` Store) data preparation for Retail Inventory Control (RICO Brand Accessories).
- **Architecture:**
  1. **Ingestion:** Scans incoming Outlook emails, assigns Unique Email IDs, and extracts `.xlsx` workbooks while ignoring signature logos.
  2. **Classification & Dry-Run Safety:** Triages emails into `VALID`, `REVIEW`, and `INVALID` states with duplicate prevention and `--dry-run` verification.
  3. **Structured Extraction:** Parses `Store | Item | Qty` blocks into validated `AllocationRecord` tables ready for SAP `ZMEE013UN`.
  4. **Categorization:** Labels processed threads (`SCM Bot - Scraped` vs `SCM Bot - Review`).
- **Outcome:** **87 / 87 automated regression & edge-case tests passed (100% pass rate)**; zero duplicate STO uploads.

### 2. Tableau Return & Rotation Report Automation (`Insight ReturnRotate`)
- **Stack:** Python, Selenium, Pandas, Windows Credential Manager (`keyring`), Windows Task Scheduler
- **Scope:** Automated daily 07:00 headless extraction and normalization of Erajaya's Tableau Insight *ReturnRotate* dashboard (`All Status Detail` & `Persentase By Week`).
- **Architecture:** Uses persistent Chrome profiles (`_insight_profile_bg`), keyring credential storage (zero plaintext passwords), automated 2-step SSO login, UTF-16 TSV / `.xlsx` crosstab download, and `df.ffill()` forward-fill cleanup.
- **Outcome:** Delivers clean Return-to-DC SLA aging reports prior to the 09:10 morning allocation cycle.

### 3. Inventory Health, Replenishment & Store-to-Store Rotation Model (APEX)
- **Stack:** Blue Yonder (`BY`), `BROTO` Auto-STO, Advanced Excel, Multi-Echelon Network Modeling
- **Scope:** Inventory health diagnostics and donor-to-receiver stock rotation across **1,957 stores** and **95,458 store&times;SKU combinations** (`160,603` units sold over 30 days).
- **Outcome:** Identified **48,500 units** of recoverable lost-sales opportunity, saved **250–500 manual hours**, and aligned network KPIs (`Distribution Spread >81%`, `Return Ratio <2.49%`, `OOS <15%`).

---

## Consolidated Work Samples (PMO, General Affairs, BI & ESG)
- **Project Documentation & Task Monitoring System (Jira Kanban):** 4-tier hierarchy (Epic &rarr; Feature &rarr; Task &rarr; Asset) tracking 20+ multi-workstream deliverables.
- **EU–ASEAN Policy Dialogue 2026 Execution Plan:** Hybrid regional event blueprint (Manila, ~100 stakeholders, 80+ mapped delegates).
- **Corporate Vendor & Office Support Database (Jakarta):** 90+ vetted suppliers benchmarked across 7 GA categories.
- **Executive Documentation & Budget Absorption Control:** 800+ official documents managed; improved budget absorption from 40% to 77.13%.
- **Published ESG Research (*Jurnal Pena Wimaya*, Vol. 5 No. 2, 2025):** Global Production Network (GPN) analysis of cobalt supply chains and children's rights in the DRC (LPPM Research Grant Awardee).

---

## Professional Experience
- **PT Erajaya Swasembada Tbk** — *Retail Inventory Control (RICO) & Supply Chain Operations* (Jun 2026 – Present, Jakarta)
- **Ministry of Trade of the Republic of Indonesia** — *Internal Audit, Compliance & Administrative Support* (Dec 2025 – May 2026, Jakarta)
- **Teleperformance Indonesia** — *Operational Administrative Officer (US Market)* (Sep 2025 – Nov 2025, Yogyakarta)
- **Agoge** — *Operations Administrator* (Mar 2025 – Aug 2025, Yogyakarta)
- **MOI Brands / PT Tangga Hijau Kreasi** — *Sales & Operation Administrator* (Jun 2023 – Sep 2023, Yogyakarta)

## Education & Certifications
- **UPN "Veteran" Yogyakarta** — Bachelor of Social Science (S.Sos.) in International Relations, **GPA 3.82 / 4.00** (2021–2025)
- **HP LIFE Foundation** — Agile Project Management Certificate (2026)
- **EF SET** — English Certificate C2 Proficient (73/100, 2025)
