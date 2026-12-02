/* ==========================================================================
   DELFIA PUTRI YANDA — PORTFOLIO INTERACTIVITY
   ========================================================================== */

const CASE_STUDIES = {
  sap: {
    kicker: "SUPPLY CHAIN AUTOMATION · SAP MM & OUTLOOK PIPELINE",
    title: "SAP Stock Report & SCM Allocation Mail Automation",
    overview: "Designed and validated an automated ingestion and allocation extraction workflow for Retail Inventory Control (RICO Brand Accessories) to eliminate manual email sorting, attachment scraping, and duplicate SAP Stock Transport Order (STO) preparation.",
    architecture: [
      "Phase 1 — Ingestion: Connects to Outlook mail inflow, filters candidate allocation emails, assigns a Unique Email ID for end-to-end audit traceability, and supports multi-workbook attachments while ignoring signature images/logos.",
      "Phase 2 — Classification & Dry-Run Safety: Checks duplicate identifiers prior to extraction, classifies every email into VALID, REVIEW, or INVALID, preserves Read/Unread state, and validates logic safely via --dry-run mode.",
      "Phase 3 — Structured Extraction: Parses repeated Store | Item | Qty blocks into normalized AllocationRecord schemas, cross-checking SAP SLOC (1005 MDC vs 1001 Store) and regional routing tables for ZMEE013UN upload.",
      "Phase 4 — Outlook Categorization: Writes status labels back to Outlook (SCM Bot - Scraped vs SCM Bot - Review) for instant operational triage."
    ],
    codeSnippet: `# Structured AllocationRecord & Triage Pipeline (Excerpt)
@dataclass
class AllocationRecord:
    email_uid: str
    sistem: str          # e.g. '1020' (ERA), '1170' (DCM)
    from_plant: str      # e.g. 'BGC1' / 'BIC1' (MDC Cikupa)
    to_store: str        # Store / RDC plant code
    material: str        # 10-digit SAP Matcode
    sloc: str            # '1005' (MDC) -> '1001' (Store)
    qty: int
    status: str          # 'VALID' | 'REVIEW' | 'INVALID'`,
    impact: "87 / 87 automated regression & edge-case tests passed (100% success rate), covering duplicate files, corrupted attachments, and missing fields."
  },
  tableau: {
    kicker: "BI REPORTING AUTOMATION · PYTHON + SELENIUM + WINDOWS SCHEDULER",
    title: "Tableau Return & Rotation Report Automation (Insight ReturnRotate)",
    overview: "Built a production Python + Selenium automation script (open_insight_dashboard.py) that logs into Erajaya's Tableau Insight server, extracts ReturnRotate crosstab reports headlessly, and prepares clean datasets before morning allocation cycles.",
    architecture: [
      "Credential & Session Security: Stores credentials in Windows Credential Manager via Python keyring (service='Insight') with zero hardcoded passwords, paired with persistent Chrome user-data profiles (_insight_profile & _insight_profile_bg).",
      "Two-Step SSO Login Handler: Automatically detects active Tableau sessions or completes two-step username/password authentication seamlessly.",
      "Headless Crosstab Extraction: Runs via Windows Task Scheduler daily at 07:00 (--headless --crosstab 'All Status Detail' / 'Persentase By Week'), saving clean .xlsx or UTF-16 TSV crosstabs.",
      "Pandas Forward-Fill Normalization: Automatically parses Tableau merged-cell exports using df.ffill() so Return-to-DC SLA aging and Return Ratio (<2.49% Grade A target) are immediately ready for daily ops."
    ],
    codeSnippet: `# Scheduled CLI Execution (Windows Task Scheduler @ 07:00 Daily)
python open_insight_dashboard.py --headless --crosstab "All Status Detail"
python open_insight_dashboard.py --headless --crosstab "Persentase By Week" --format csv

# Tableau UTF-16 TSV Normalization
df = pd.read_csv("unduhan/Persentase_By_Week.csv", sep="\t", encoding="utf-16").ffill()`,
    impact: "Eliminated repetitive morning dashboard exports, guaranteeing 07:00 SLA & Return-to-DC visibility across regional hubs prior to the 09:10 morning allocation window."
  },
  apex: {
    kicker: "INVENTORY OPTIMIZATION · MULTI-ECHELON REPLENISHMENT & ROTATION",
    title: "Inventory Health, Replenishment & Store-to-Store Rotation (APEX)",
    overview: "Operationalized a network-wide inventory health and replenishment framework across 1,957 retail stores and 95,458 store×SKU combinations (160,603 units sold over 30 days) to resolve simultaneous out-of-stock (OOS) losses and trapped overstock.",
    architecture: [
      "Blue Yonder & BROTO Integration: Evaluates 30-day and 90-day average sales velocity, TDR/Planogram minimums, open STOs, and Transit Lead Time to compute true Coverage Duration (CovDur).",
      "Coverable vs. Non-Coverable OOS Triage: Separates true network shortages from local OOS items that can be fulfilled immediately using donor overstock from nearby stores or Regional Distribution Centers (RDC).",
      "Hub-and-Spoke & Store-to-Store Rotation: Matches high-CovDur donor stores with high-velocity OOS receiver stores to unlock trapped working capital without waiting for central MDC replenishment.",
      "6M Fishbone Root-Cause & KPI Governance: Tracks 7 core RICO KPIs including Distribution Spread (>81%), Return Ratio (<2.49%), OOS (<15%), and Zero Mistake."
    ],
    codeSnippet: `# Replenishment & Rotation Decision Logic
CovDur_Days = (On_Hand_Stock + In_Transit_STO) / Daily_Sales_Velocity
Reorder_Point = (Daily_Sales_Velocity * Lead_Time_Days) + Safety_Stock
Rotation_Status = "DONOR_OVERSTOCK" if CovDur_Days > 45 else ("RECEIVER_OOS" if CovDur_Days < 7 else "HEALTHY")`,
    impact: "Quantified 48,500 units of recoverable lost-sales opportunity and reduced manual cross-store stock analysis by 250–500 hours."
  },
  jira: {
    kicker: "PROJECT MANAGEMENT · AGILE KANBAN GOVERNANCE",
    title: "Jira Kanban Project Documentation & Task Monitoring System",
    overview: "Designed a multi-workstream Kanban governance board in Jira to track deliverables, external dependencies, and weekly/monthly reporting across 20+ concurrent workstreams.",
    architecture: [
      "4-Tier Hierarchy: Structured work into Epic (Major Activities) → Feature (Key Deliverables) → Task (Operational Work) → Asset (Outputs & Documents).",
      "5-Stage Workflow: Backlog (Idea) → To Do → In Progress → In Review (External Dependency Bottleneck Flag) → Done.",
      "Governance Cadence: Weekly internal check-ins on risks/blockers, monthly cross-workstream tracker reviews, and centralized SharePoint/Google Drive archiving."
    ],
    codeSnippet: `Workflow: [Backlog] -> [To Do] -> [In Progress] -> [In Review (External)] -> [Done]
Cadence:  Weekly Team Sync + Monthly Executive Tracker + Centralized Digital Archive`,
    impact: "Delivered 100% on-time milestone visibility across multi-stakeholder projects and eliminated untracked external review bottlenecks."
  },
  euansean: {
    kicker: "INTERNATIONAL COORDINATION · EVENT & STAKEHOLDER MAPPING",
    title: "EU–ASEAN Policy Dialogue 2026 — Execution & Risk Plan",
    overview: "Architected an end-to-end operational plan and stakeholder mapping matrix for a hybrid regional policy dialogue ('Sustainable Blue Economy', Manila, ~100 institutional participants).",
    architecture: [
      "Stakeholder Mapping: Segmented 80+ institutional delegates, speakers, academic panelists, and regional partners across ASEAN and EU bodies.",
      "3-Phase Execution Plan: Pre-Event (Concept note, speaker confirmation, hybrid AV readiness, travel/accommodation), During-Event (Registration, session timekeeping, live hybrid moderation), and Post-Event (Policy recommendation synthesis & summary report).",
      "Risk Mitigation Matrix: Pre-mapped technical failover, speaker substitution, and schedule buffer protocols."
    ],
    codeSnippet: `Event:   EU-ASEAN Policy Dialogue 2026 (Sustainable Blue Economy)
Format:  Hybrid (Manila, Philippines) | ~100 Stakeholders | 80+ Mapped Delegates`,
    impact: "Translated complex regional policy objectives into a structured, audit-ready operational playbook."
  },
  vendor: {
    kicker: "GENERAL AFFAIRS & PROCUREMENT · JAKARTA VENDOR DATABASE",
    title: "Corporate Support & Office Vendor Database (Jakarta)",
    overview: "Built a centralized procurement and General Affairs vendor directory covering 90+ vetted suppliers across all 5 Jakarta administrative regions to accelerate corporate event and office sourcing.",
    architecture: [
      "7 Standardized Categories: Catering (15), Snack Box (15), Meeting Rooms (13), ATK & Seminar Kits (15), Printing Vendors (15), Flower Boards (15), and Bouquets (15).",
      "Commercial Benchmarking: Documented minimum order quantities (MOQ), unit price ranges (Rp75 to Rp12,000,000), coverage areas, and preferred vendor tiers.",
      "Operational Readiness: Enabled instant side-by-side price comparison and direct WhatsApp/website contact for rapid GA purchasing."
    ],
    codeSnippet: `Categories: 7 Operational Pillars | Total Vetted Vendors: 90+ | Preferred Tier: 28
Coverage:   Jakarta Pusat, Selatan, Barat, Utara, Timur & Jabodetabek`,
    impact: "Cut vendor sourcing turnaround time for corporate meetings, seminars, and office operations across Jakarta."
  },
  docs: {
    kicker: "EXECUTIVE SUPPORT & GOVERNANCE · AUDIT & BUDGET CONTROL",
    title: "Executive Documentation, MoM Workflow & Budget Absorption Control",
    overview: "Established standardized administrative documentation, 24-hour Meeting Minutes (MoM) turnaround, and financial oversight systems across government audit and organizational leadership roles.",
    architecture: [
      "3-Step Meeting Governance: Structured agenda-based note-taking during sessions → Formal MoM & summary email within 24 hours → Action tracker reminders.",
      "High-Volume Compliance: Reviewed and validated 30–120+ daily audit/financial documents at the Ministry of Trade and authorized 500+ official letters annually as Student Council Chairperson.",
      "Budget Control Framework: Monitored quarterly fund allocations and instituted transparent financial reporting guidelines."
    ],
    codeSnippet: `Documents Managed: 800+ Official Records & 300+ Bilingual MoUs / Proposals / ToRs
Budget Absorption: Improved from 40% (untracked baseline) to 77.13% verified absorption`,
    impact: "Raised organizational budget absorption from 40% to 77.13% and maintained 98%+ KPI accuracy across 2,400+ operational cases."
  },
  esg: {
    kicker: "PUBLISHED RESEARCH · GLOBAL SUPPLY CHAIN ESG",
    title: "Cobalt Supply Chains & Children's Rights in the DRC (Jurnal Pena Wimaya)",
    overview: "Authored and published a peer-reviewed Global Production Network (GPN) analysis examining child labour risks, Artisanal and Small-Scale Mining (ASM), and corporate ESG due diligence in Democratic Republic of the Congo cobalt supply chains.",
    architecture: [
      "Empirical Findings: Analyzed DRC's >60% share of global cobalt supply (~48% global reserves; 15–30% originating from ASM sectors) and evaluated the U.S. COTECCO humanitarian diplomacy intervention (17% child labour reduction, 2,418 children reintegrated into school, 750 officials trained).",
      "ESG Benchmarking: Evaluated governance gaps against UN Guiding Principles on Business and Human Rights (UNGPs), UN Global Compact, and OECD Due Diligence Guidance."
    ],
    codeSnippet: `Publication: Jurnal Pena Wimaya, Vol. 5 No. 2 (2025) | LPPM Student Research Grant
Frameworks:  Global Production Network (GPN) · UNGPs · OECD Due Diligence Guidance`,
    impact: "Awarded LPPM UPN 'Veteran' Yogyakarta Student Research Grant and published in Vol. 5, No. 2 (2025)."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const flagshipCards = document.querySelectorAll(".flagship-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      flagshipCards.forEach((card) => {
        const cats = card.dataset.category || "";
        card.style.display = (filter === "all" || cats.includes(filter)) ? "block" : "none";
      });

      projectCards.forEach((card) => {
        const cats = card.dataset.category || "";
        if (filter === "all" || cats.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 2. Case Study Modal
  const modal = document.getElementById("caseModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll("[data-case]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const key = trigger.dataset.case;
      const data = CASE_STUDIES[key];
      if (!data) return;

      modalBody.innerHTML = `
        <div class="section-kicker">${data.kicker}</div>
        <h2 style="margin:0 0 0.75rem;font-size:1.5rem;letter-spacing:-0.02em;">${data.title}</h2>
        <p style="color:#475569;margin:0 0 1.25rem;">${data.overview}</p>
        <h4 style="font-family:var(--font-mono);font-size:0.8rem;text-transform:uppercase;color:#0f766e;margin:0 0 0.5rem;">Execution &amp; System Architecture</h4>
        <ul style="padding-left:1.2rem;color:#334155;font-size:0.9rem;margin:0 0 1.25rem;">
          ${data.architecture.map((item) => `<li style="margin-bottom:0.45rem;">${item}</li>`).join("")}
        </ul>
        <h4 style="font-family:var(--font-mono);font-size:0.8rem;text-transform:uppercase;color:#0f766e;margin:0 0 0.5rem;">Technical Schema / Workflow</h4>
        <pre class="modal-pre">${data.codeSnippet}</pre>
        <div class="project-impact" style="margin-top:1.25rem;margin-bottom:0;">
          <strong>Verified Outcome:</strong> ${data.impact}
        </div>
      `;
      modal.classList.add("open");
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", () => modal.classList.remove("open"));
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // 3. Interactive Inventory Health & Replenishment Simulator
  const stockInput = document.getElementById("simStock");
  const transitInput = document.getElementById("simTransit");
  const salesInput = document.getElementById("simSales");
  const leadInput = document.getElementById("simLead");

  function updateSimulator() {
    if (!stockInput) return;
    const stock = Math.max(0, parseFloat(stockInput.value) || 0);
    const transit = Math.max(0, parseFloat(transitInput.value) || 0);
    const sales30 = Math.max(0.1, parseFloat(salesInput.value) || 0.1);
    const leadDays = Math.max(1, parseFloat(leadInput.value) || 1);

    const dailyVelocity = sales30 / 30;
    const totalAvailable = stock + transit;
    const covDur = totalAvailable / dailyVelocity;
    const safetyStock = Math.ceil(dailyVelocity * 7);
    const reorderPoint = Math.ceil(dailyVelocity * leadDays + safetyStock);
    const targetStock30 = Math.ceil(dailyVelocity * 30 + safetyStock);
    const actionQty = targetStock30 - totalAvailable;

    document.getElementById("outCovDur").textContent = `${covDur.toFixed(1)} days`;
    document.getElementById("outRop").textContent = `${reorderPoint} units`;

    const actionEl = document.getElementById("outAction");
    const badgeEl = document.getElementById("outStatus");

    if (covDur < 7) {
      actionEl.textContent = `+${Math.max(1, actionQty)} units`;
      badgeEl.textContent = "CRITICAL OOS · REPLENISH / ROTATE IN";
      badgeEl.style.background = "#991b1b";
      badgeEl.style.color = "#fecaca";
    } else if (covDur <= 45) {
      actionEl.textContent = actionQty > 0 ? `+${actionQty} units` : "0 units";
      badgeEl.textContent = "HEALTHY COVERAGE · OPTIMAL";
      badgeEl.style.background = "#065f46";
      badgeEl.style.color = "#a7f3d0";
    } else {
      const excess = Math.max(0, Math.floor(totalAvailable - dailyVelocity * 35));
      actionEl.textContent = `-${excess} excess`;
      badgeEl.textContent = "OVERSTOCK DONOR · ROTATE OUT";
      badgeEl.style.background = "#92400e";
      badgeEl.style.color = "#fde68a";
    }
  }

  [stockInput, transitInput, salesInput, leadInput].forEach((inp) => {
    if (inp) inp.addEventListener("input", updateSimulator);
  });
  updateSimulator();
});
