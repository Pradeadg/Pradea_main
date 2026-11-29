"use client";

import { useState } from "react";
import styles from "./AnvieoProductMockups.module.css";

type TenantMode = "saas" | "pilot";
type RegView = "after" | "before";

interface GardaScenario {
  id: string;
  label: string;
  prompt: string;
  answer: string;
  highlights: string[];
  actions: string[];
}

const GARDA_SCENARIOS: GardaScenario[] = [
  {
    id: "shifts",
    label: "Morning shifts",
    prompt: "Who hasn't checked in for the morning shift?",
    answer:
      "2 team members haven't logged a morning check-in yet (Budi Santoso · Warehouse, and Dimas Pratama · Front Desk).",
    highlights: [
      "24 of 26 scheduled staff checked in on time",
      "1 standby shift replacement available from afternoon pool",
    ],
    actions: ["Send Check-In Reminder", "Open Shift Coverage"],
  },
  {
    id: "leave",
    label: "Leave queue",
    prompt: "Summarize pending leave requests for this week",
    answer:
      "3 leave requests are pending review. Two have full shift coverage; one overlaps with Friday peak hours.",
    highlights: [
      "Rina Kurnia (Thu, 1 day) — coverage confirmed",
      "Tari Ayu (Fri, 1 day) — overlaps morning cashier shift",
    ],
    actions: ["Review Covered Requests", "Check Friday Coverage"],
  },
  {
    id: "pilot",
    label: "PT Pixel updates",
    prompt: "Which PT Pixel jobs need client updates today?",
    answer:
      "2 active service jobs for PT Pixel Perdana Jaya moved to finishing and are waiting on client confirmation.",
    highlights: [
      "Job #412 (Display Fabrication) — ready for proof review",
      "Acrylic Stock SKU-08 — below reorder buffer",
    ],
    actions: ["Draft Client Update", "Flag Low Stock"],
  },
];

// TODO(verify): swap with final Figma exports when ready
export default function AnvieoProductMockups() {
  const [tenantMode, setTenantMode] = useState<TenantMode>("saas");
  const [activeNav, setActiveNav] = useState<string>("Overview");
  const [selectedGardaId, setSelectedGardaId] = useState<string>("shifts");
  const [triggeredAction, setTriggeredAction] = useState<string | null>(null);
  const [regView, setRegView] = useState<RegView>("after");

  const activeScenario =
    GARDA_SCENARIOS.find((item) => item.id === selectedGardaId) ??
    GARDA_SCENARIOS[0];

  const navItems =
    tenantMode === "saas"
      ? [
          "Overview",
          "Employees",
          "Attendance / Shifts",
          "Leave & Requests",
          "GARDA AI",
        ]
      : [
          "Overview",
          "Service Jobs",
          "Inventory & Stock",
          "Client Updates",
          "HR & Crew",
          "GARDA AI",
        ];

  const handleModeChange = (mode: TenantMode) => {
    setTenantMode(mode);
    setActiveNav("Overview");
    setSelectedGardaId(mode === "pilot" ? "pilot" : "shifts");
    setTriggeredAction(null);
  };

  return (
    <div className={styles.stack}>
      {/* 1. Dynamic UI Workspace: HR-First SaaS vs Managed-Service Mode (PT Pixel) */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div>
            <span className={styles.cardEyebrow}>
              Interactive Product UI · Dynamic UI per Tenant
            </span>
            <h3 className={styles.cardTitle}>
              HR-First SaaS Mode vs. Managed-Service Mode (PT Pixel)
            </h3>
          </div>
          <div
            className={styles.segmented}
            role="tablist"
            aria-label="Workspace tenant mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tenantMode === "saas"}
              className={`${styles.segBtn} ${
                tenantMode === "saas" ? styles.segBtnActive : ""
              }`}
              onClick={() => handleModeChange("saas")}
            >
              HR-First SaaS Mode
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tenantMode === "pilot"}
              className={`${styles.segBtn} ${
                tenantMode === "pilot" ? styles.segBtnActive : ""
              }`}
              onClick={() => handleModeChange("pilot")}
            >
              Managed-Service Mode (PT Pixel)
            </button>
          </div>
        </div>

        <div className={styles.workspaceFrame}>
          <aside className={styles.sidebar} aria-label="Workspace navigation">
            <div className={styles.brandRow}>
              <img
                src="/projects/anvieo/anvieo-mark-light.png"
                alt="Anvieo dark-surface logo mark"
                width={24}
                height={24}
                className={styles.brandIcon}
              />
              <div>
                <span className={styles.brandName}>Anvieo</span>
                <span className={styles.tenantLabel}>
                  {tenantMode === "saas" ? "SME HR-First" : "PT Pixel Pilot"}
                </span>
              </div>
            </div>

            <nav className={styles.navList}>
              {navItems.map((nav) => {
                const isActive = activeNav === nav;
                return (
                  <button
                    key={nav}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveNav(nav)}
                    className={`${styles.navItem} ${
                      isActive ? styles.navItemActive : ""
                    }`}
                  >
                    <span>{nav}</span>
                    {nav === "GARDA AI" && (
                      <span className={styles.navAiDot} aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className={styles.mainPane}>
            <div className={styles.paneTop}>
              <div>
                <span className={styles.paneContext}>
                  {tenantMode === "saas"
                    ? "Track A · General SaaS Release"
                    : "Track B · PT Pixel Perdana Jaya"}
                </span>
                <p className={styles.paneHeading}>
                  {activeNav} —{" "}
                  {tenantMode === "saas"
                    ? "Daily HR & Shift Operations"
                    : "Service Workflow & Stock Control"}
                </p>
              </div>
              <span className={styles.modeChip}>
                {tenantMode === "saas" ? "Scoped Entry" : "Modular Dynamic UI"}
              </span>
            </div>

            {tenantMode === "saas" ? (
              <>
                <div className={styles.kpiRow}>
                  <div className={styles.kpiBox}>
                    <span className={styles.kpiLabel}>Team Checked In</span>
                    <strong className={styles.kpiValue}>24 / 26</strong>
                    <span className={styles.kpiNote}>Morning shift active</span>
                  </div>
                  <div className={styles.kpiBox}>
                    <span className={styles.kpiLabel}>Attendance / Shifts</span>
                    <strong className={styles.kpiValue}>2 Follow-ups</strong>
                    <span className={styles.kpiNote}>1 standby cover ready</span>
                  </div>
                  <div className={styles.kpiBox}>
                    <span className={styles.kpiLabel}>Leave &amp; Requests</span>
                    <strong className={styles.kpiValue}>3 Pending</strong>
                    <span className={styles.kpiNote}>2 pre-checked covered</span>
                  </div>
                </div>

                <div className={styles.tableBox}>
                  <div className={styles.tableRowHead}>
                    <span>Employee</span>
                    <span>Shift / Role</span>
                    <span>Status</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span>Sari Wulandari</span>
                    <span>Morning Counter · 08:00</span>
                    <span className={styles.statusGood}>Checked in 07:54</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span>Budi Santoso</span>
                    <span>Warehouse Ops · 08:00</span>
                    <span className={styles.statusWarn}>Awaiting check-in</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span>Rina Kurnia</span>
                    <span>Branch Coordinator</span>
                    <span className={styles.statusNeutral}>Leave request (Thu)</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className={styles.kpiRow}>
                  <div className={styles.kpiBox}>
                    <span className={styles.kpiLabel}>Active Service Jobs</span>
                    <strong className={styles.kpiValue}>14 Jobs</strong>
                    <span className={styles.kpiNote}>2 ready for client review</span>
                  </div>
                  <div className={styles.kpiBox}>
                    <span className={styles.kpiLabel}>Inventory &amp; Stock</span>
                    <strong className={styles.kpiValue}>3 Low SKUs</strong>
                    <span className={styles.kpiNote}>Reorder threshold flagged</span>
                  </div>
                  <div className={styles.kpiBox}>
                    <span className={styles.kpiLabel}>Client Updates</span>
                    <strong className={styles.kpiValue}>4 Due Today</strong>
                    <span className={styles.kpiNote}>Synced from workshop log</span>
                  </div>
                </div>

                <div className={styles.tableBox}>
                  <div className={styles.tableRowHead}>
                    <span>Workflow Item</span>
                    <span>Owner / Channel</span>
                    <span>Action State</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span>Job #412 · Display Fabrication</span>
                    <span>Finishing Team</span>
                    <span className={styles.statusGood}>Ready for client proof</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span>Acrylic Sheet 3mm (SKU-08)</span>
                    <span>Inventory Watch</span>
                    <span className={styles.statusWarn}>Below buffer stock</span>
                  </div>
                  <div className={styles.tableRow}>
                    <span>PT Pixel Crew Roster</span>
                    <span>Field &amp; Workshop</span>
                    <span className={styles.statusNeutral}>All shifts assigned</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 2. Embedded GARDA Chat Panel + 3. Before/After Simplified Registration */}
      <div className={styles.twoColGrid}>
        <div className={styles.card}>
          <div className={styles.cardHeaderCol}>
            <span className={styles.cardEyebrow}>
              Embedded AI · GARDA Chat UX
            </span>
            <h3 className={styles.cardTitle}>
              Contextual Questions &amp; 1-Click Actions
            </h3>
            <p className={styles.cardSub}>
              GARDA reads the active workspace context so owners do not have to
              re-explain team or job state.
            </p>
          </div>

          <div
            className={styles.promptPills}
            role="group"
            aria-label="Sample GARDA prompts"
          >
            {GARDA_SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                type="button"
                aria-pressed={selectedGardaId === scenario.id}
                onClick={() => {
                  setSelectedGardaId(scenario.id);
                  setTriggeredAction(null);
                }}
                className={`${styles.promptChip} ${
                  selectedGardaId === scenario.id ? styles.promptChipActive : ""
                }`}
              >
                {scenario.label}
              </button>
            ))}
          </div>

          <div className={styles.gardaPanel}>
            <div className={styles.gardaUserMsg}>
              <span className={styles.msgRole}>Owner</span>
              <p>{activeScenario.prompt}</p>
            </div>

            <div className={styles.gardaBotMsg}>
              <div className={styles.gardaBotHead}>
                <span className={styles.gardaBadge}>GARDA AI</span>
                <span className={styles.gardaScope}>
                  Grounded in live workspace view
                </span>
              </div>
              <p className={styles.gardaAnswer}>{activeScenario.answer}</p>
              <ul className={styles.gardaBullets}>
                {activeScenario.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className={styles.gardaActions}>
                {activeScenario.actions.map((action) => (
                  <button
                    key={action}
                    type="button"
                    onClick={() => setTriggeredAction(action)}
                    className={`${styles.gardaActionBtn} ${
                      triggeredAction === action
                        ? styles.gardaActionBtnDone
                        : ""
                    }`}
                  >
                    {triggeredAction === action ? `✓ ${action}` : action}
                  </button>
                ))}
              </div>
              {triggeredAction && (
                <p className={styles.actionFeedback} role="status">
                  Queued “{triggeredAction}” in the workspace preview for team
                  confirmation.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeaderCol}>
            <span className={styles.cardEyebrow}>
              Onboarding &amp; Engineering Alignment
            </span>
            <h3 className={styles.cardTitle}>
              Simplified Registration &amp; Type Scale
            </h3>
            <p className={styles.cardSub}>
              Refined with engineering to cut setup friction and improve form
              legibility for everyday MSME users.
            </p>
          </div>

          <div
            className={styles.segmented}
            role="tablist"
            aria-label="Registration comparison"
          >
            <button
              type="button"
              role="tab"
              aria-selected={regView === "before"}
              onClick={() => setRegView("before")}
              className={`${styles.segBtn} ${
                regView === "before" ? styles.segBtnActive : ""
              }`}
            >
              Before · Dense Form
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={regView === "after"}
              onClick={() => setRegView("after")}
              className={`${styles.segBtn} ${
                regView === "after" ? styles.segBtnActive : ""
              }`}
            >
              After · Essential Fields
            </button>
          </div>

          {regView === "before" ? (
            <div className={styles.regCardBefore}>
              <div className={styles.regBadgeWarn}>
                Early Draft · High Cognitive Load
              </div>
              <div className={styles.denseGrid}>
                <div className={styles.denseField}>
                  <span>Legal Entity &amp; Tax ID (NPWP)*</span>
                  <div>PT / CV / Tax registration number...</div>
                </div>
                <div className={styles.denseField}>
                  <span>Branch Hierarchy Code*</span>
                  <div>HQ-01 / SUB-02...</div>
                </div>
                <div className={styles.denseField}>
                  <span>Chart of Accounts Template*</span>
                  <div>Select 14-tier ledger...</div>
                </div>
                <div className={styles.denseField}>
                  <span>ERP Module Matrix*</span>
                  <div>Finance + Procurement + Inventory + HR...</div>
                </div>
              </div>
              <p className={styles.regNote}>
                11px micro-labels and multi-module checkboxes delayed time to
                first value.
              </p>
            </div>
          ) : (
            <div className={styles.regCardAfter}>
              <div className={styles.regBadgeGood}>
                Aligned Release · Readable Type Scale
              </div>
              <div className={styles.cleanForm}>
                <div className={styles.cleanField}>
                  <span>Business Name</span>
                  <div>Kopi Nusantara Roastery</div>
                </div>
                <div className={styles.cleanField}>
                  <span>Work Email or WhatsApp</span>
                  <div>owner@kopinusantara.id</div>
                </div>
                <div className={styles.cleanField}>
                  <span>Team Size (HR-First Setup)</span>
                  <div>10 – 30 people</div>
                </div>
                <div className={styles.cleanSubmit}>
                  Create Workspace &amp; Launch HR View →
                </div>
              </div>
              <p className={styles.regNote}>
                3 essential fields, 14–16px readable body/label scale, and
                direct entry into HR workflows.
              </p>
            </div>
          )}

          {/* Dual-surface Anvieo Brand Mark showcase */}
          <div className={styles.brandPair}>
            <div className={styles.brandTileDark}>
              <img
                src="/projects/anvieo/anvieo-mark-light.png"
                alt="Anvieo light brand mark displayed on dark product surface"
                width={36}
                height={36}
              />
              <div>
                <strong>Dark Surface Mark</strong>
                <span>Core dashboard &amp; dark UI</span>
              </div>
            </div>
            <div className={styles.brandTileLight}>
              <img
                src="/projects/anvieo/anvieo-mark-dark.png"
                alt="Anvieo dark brand mark displayed on light onboarding surface"
                width={36}
                height={36}
              />
              <div>
                <strong>Light Surface Mark</strong>
                <span>Print, docs &amp; light cards</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
