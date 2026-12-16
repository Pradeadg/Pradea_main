export interface WorkMedia {
  kind: "mockup" | "image" | "video";
  ref: string;
  mobileRef?: string;
}

export interface WorkMetric {
  label: string;
  value: string;
}

export interface WorkFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface CaseStudyDiscoveryItem {
  number: string;
  title: string;
  description: string;
}

export interface CaseStudyDecisionPair {
  number: string;
  problem: string;
  response: string;
}

export interface CaseStudyExplorationCard {
  number: string;
  title: string;
  summary: string;
}

export interface CaseStudyMediaItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  tone?: "dark" | "light";
}

export interface DecisionArchitectureSpec {
  riskScore: {
    heading: string;
    summary: string;
    sources: string[];
    tiers: { range: string; label: string; meaning: string }[];
  };
  confidenceThreshold: {
    heading: string;
    summary: string;
    tiers: { range: string; label: string; meaning: string }[];
  };
  quadrantMatrix: {
    heading: string;
    summary: string;
    quadrants: { condition: string; action: string; rationale: string }[];
  };
  automationGuardrails: {
    heading: string;
    rules: string[];
  };
  manualReviewRules: {
    heading: string;
    actions: string[];
    overrideRule: string;
  };
  rolePermissions: {
    heading: string;
    roles: { role: string; focus: string; can: string; cannot: string }[];
  };
  decisionTree: {
    heading: string;
    summary: string;
    branches: { branch: string; path: string }[];
  };
  informationArchitecture: {
    heading: string;
    levels: { level: string; title: string; items: string[] }[];
  };
}

export interface StructuredCaseStudy {
  overview: {
    heading: string;
    lead: string;
    body: string;
  };
  challenge: {
    heading: string;
    lead: string;
    body: string;
    macroStat?: {
      value: string;
      label: string;
      source: string;
    };
    designGoal?: {
      value: string;
      label: string;
      note: string;
    };
  };
  discovery: {
    heading: string;
    items: CaseStudyDiscoveryItem[];
  };
  coreInsight: {
    heading: string;
    quote: string;
    label?: string;
    attribution?: string;
  };
  findingsVsHypotheses: {
    heading: string;
    findingsLabel?: string;
    findings: string[];
    hypotheses: string[];
  };
  exploration: {
    heading: string;
    items: CaseStudyExplorationCard[];
  };
  designDecisions: {
    heading: string;
    pairs: CaseStudyDecisionPair[];
  };
  solution: {
    heading: string;
    lead: string;
    tracks?: {
      label: string;
      title: string;
      description: string;
    }[];
    engineeringCollaboration?: string;
    decisionArchitecture?: DecisionArchitectureSpec;
    media?: CaseStudyMediaItem[];
  };
  currentStatus: {
    heading: string;
    statusBadge: string;
    body: string;
  };
  nextSteps: {
    heading: string;
    items: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  keyTakeaway: {
    heading: string;
    quote: string;
    label?: string;
    attribution?: string;
  };
}

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  outcome: string;
  tagline: string;
  category: "Product Design" | "Design System" | "Mobile UX" | "Brand Identity";
  period: string;
  clientOrContext: string;
  role?: string;
  roleScope?: string;
  status?: string;
  featured: boolean;
  verified: boolean;
  imageAccent: string;
  overview: string;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: WorkMetric[];
  tags: string[];
  prototypeLink?: string;
  figmaMockupUrl?: string;
  media: WorkMedia;
  caseStudyHref?: string;
  features: WorkFeature[];
  caseStudy?: StructuredCaseStudy;
}

export type CaseStudy = WorkItem;

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "anvieo",
    slug: "anvieo",
    title: "Anvieo — Modular ERP + GARDA AI for MSMEs",
    outcome: "HR-First SaaS & Pilot Prep",
    tagline:
      "Modular ERP + embedded GARDA AI workspace helping Indonesian MSMEs replace scattered chats and spreadsheets with one calm operational system.",
    category: "Product Design",
    period: "Apr 2026 – Present",
    clientOrContext: "Digdaya x Bank Indonesia Hackathon → Active Product",
    role: "Co-founder & Product Designer",
    roleScope:
      "Core Dashboard, Simplified Registration & Onboarding, Dynamic UI, GARDA Chat UX — working alongside our engineering lead",
    status: "In Progress (HR-First SaaS & Pilot Preparation)",
    featured: true,
    verified: true,
    imageAccent: "from-amber-400/20 via-yellow-500/10 to-transparent",
    overview:
      "Anvieo brings modular ERP workflows and GARDA, an embedded AI assistant, into one lightweight workspace so MSME owners can monitor operations and act without switching across scattered tools.",
    problem:
      "Indonesia's MSMEs account for roughly 64+ million businesses and over 60% of national GDP (Ministry of Cooperatives and SMEs / Kemenkop UKM), yet many growing teams still rely on disconnected WhatsApp threads, spreadsheets, and paper notes.",
    solution:
      "Designed a dual-track product architecture alongside engineering: a calm HR-first SaaS entry for general SMEs, a modular Managed-Service workspace for pilot partner PT Pixel Perdana Jaya, simplified registration and readable typography, and GARDA Chat embedded directly inside operational views.",
    deliverables: [
      "HR-First SaaS Core Dashboard",
      "Dynamic Multi-Tenant UI System",
      "Simplified Registration & Onboarding",
      "Embedded GARDA AI Chat UX",
    ],
    metrics: [
      { label: "Indonesian MSMEs (Kemenkop UKM)", value: "64M+ / >60% GDP" },
      { label: "General SaaS Entry", value: "HR-First" },
      { label: "Confirmed Pilot Partner", value: "PT Pixel" },
    ],
    tags: [
      "Product Design",
      "SaaS & ERP",
      "GARDA AI UX",
      "Dynamic UI",
      "Onboarding",
    ],
    media: {
      kind: "mockup",
      ref: "anvieo",
    },
    caseStudyHref: "/work/anvieo",
    features: [
      {
        title: "HR-First SaaS Entry",
        description:
          "Scoped general SME onboarding to Overview, Employees, Attendance / Shifts, Leave & Requests, and GARDA AI to remove early ERP overwhelm.",
        iconName: "Users",
      },
      {
        title: "Dynamic Managed-Service UI",
        description:
          "Adapts workspace modules per tenant so pilot partner PT Pixel Perdana Jaya can manage service workflows, inventory, and client updates in one place.",
        iconName: "Layers",
      },
      {
        title: "Embedded GARDA Chat",
        description:
          "Sits inside operational views with contextual prompts and 1-click action buttons instead of behaving like a detached chat box.",
        iconName: "Sparkles",
      },
    ],
    caseStudy: {
      overview: {
        heading: "Context before process.",
        lead: "Anvieo started at the Digdaya x Bank Indonesia Hackathon and evolved into an active product built for growing Indonesian MSMEs.",
        body: "Anvieo brings modular ERP workflows and GARDA, an embedded AI assistant, into one lightweight workspace so MSME owners can monitor operations and act without switching across scattered tools.",
      },
      challenge: {
        heading: "Operational visibility breaks down across disconnected tools.",
        lead: "Growing teams spend their day chasing context across separate apps instead of running the business.",
        body: "Indonesia's MSMEs account for roughly 64+ million businesses and over 60% of national GDP (Ministry of Cooperatives and SMEs / Kemenkop UKM), yet many growing teams still rely on disconnected WhatsApp threads, spreadsheets, and paper notes. Once staff, shifts, inventory, and client updates scale beyond a few people, owners lose a clear view of what needs attention today.",
        macroStat: {
          value: "64M+ businesses · >60% GDP",
          label: "Indonesian MSME footprint powering the national economy",
          source: "Ministry of Cooperatives and SMEs (Kemenkop UKM)",
        },
      },
      discovery: {
        heading: "Grounding scope in real operations and engineering reality.",
        items: [
          {
            number: "01",
            title: "Managed-Service Pilot Discovery (PT Pixel Perdana Jaya)",
            description:
              "Mapped how inventory, service workflows, and client updates were scattered across multiple channels.",
          },
          {
            number: "02",
            title: "SaaS Scope Alignment with Engineering",
            description:
              "Reviewed early product complexity with our engineering lead and aligned on launching the general SaaS release with HR workflows first instead of exposing every ERP module at once.",
          },
          {
            number: "03",
            title: "Cross-Channel Workflow Mapping",
            description:
              "Traced how daily operational updates moved between WhatsApp threads, spreadsheets, and branch staff.",
          },
        ],
      },
      coreInsight: {
        heading: "Core Insight",
        quote:
          "The bottleneck isn't effort—it's the lack of one calm system that connects daily data and surfaces what needs action now.",
      },
      findingsVsHypotheses: {
        heading: "Separating what we observed from what we are testing next.",
        findings: [
          "Daily updates are fragmented across chat threads, ad-hoc spreadsheets, and manual notes.",
          "Dense multi-field registration and full-suite ERP menus create immediate friction during first-time setup.",
          "Small teams need a lighter entry point that delivers value in minutes rather than weeks of configuration.",
        ],
        hypotheses: [
          "Launching general SaaS with an HR-first entry (employees, attendance, shifts, leave) reduces setup friction and gives owners an immediate daily habit.",
          "Embedding GARDA directly inside operational screens helps non-technical owners ask plain questions and act faster.",
        ],
      },
      exploration: {
        heading: "Four exploration tracks shaping the product experience.",
        items: [
          {
            number: "01",
            title: "HR-First SaaS Entry",
            summary:
              "Focused navigation built around Overview, Employees, Attendance / Shifts, Leave & Requests, and GARDA AI as the first general SaaS milestone.",
          },
          {
            number: "02",
            title: "Managed-Service Mode (PT Pixel)",
            summary:
              "Modular tenant configuration layering service jobs, inventory, and client update tracking for confirmed pilot partner PT Pixel Perdana Jaya.",
          },
          {
            number: "03",
            title: "Simplified Registration & Onboarding",
            summary:
              "Trimmed early multi-step configuration down to essential fields with clearer hierarchy and readable typography.",
          },
          {
            number: "04",
            title: "Embedded GARDA Chat",
            summary:
              "Contextual assistant panel anchored beside operational tables with structured summaries and 1-click action prompts.",
          },
        ],
      },
      designDecisions: {
        heading: "Key problem-to-design responses.",
        pairs: [
          {
            number: "01",
            problem:
              "Exposing full ERP modules on day one overwhelmed first-time MSME owners and slowed engineering delivery.",
            response:
              "Scoped the general SaaS navigation to HR-first workflows while preserving modular expansion through tenant-driven Dynamic UI.",
          },
          {
            number: "02",
            problem:
              "Engineering critique highlighted that the initial sign-up form was too dense and small helper labels hurt legibility.",
            response:
              "Redesigned registration around essential fields only, upgraded the body and label type scale, and streamlined onboarding spacing.",
          },
          {
            number: "03",
            problem:
              "Detached AI chat sidebars forced owners to re-explain context before getting a useful operational answer.",
            response:
              "Embedded GARDA Chat directly inside operational views with pre-scoped context and 1-click follow-up actions.",
          },
        ],
      },
      solution: {
        heading: "Two aligned product tracks, one calm interface system.",
        lead: "Working closely with our engineering lead, we refined registration form simplicity, typography legibility, and modular navigation so the same core UI serves both general SaaS adopters and managed-service pilots.",
        tracks: [
          {
            label: "Track A · General SaaS Release",
            title: "HR-First SaaS Workspace",
            description:
              "A focused starting point centered on Overview, Employees, Attendance / Shifts, Leave & Requests, and GARDA AI—giving MSMEs an immediate operational pulse without ERP bloat.",
          },
          {
            label: "Track B · Managed-Service Pilot",
            title: "Modular Workspace for PT Pixel Perdana Jaya",
            description:
              "Dynamic UI adapts the sidebar and operational views to surface service workflows, inventory tracking, and client update queues tailored to PT Pixel's operations.",
          },
        ],
        engineeringCollaboration:
          "Alongside our engineering lead, we audited early screens and simplified the sign-up flow, raised label contrast and type scale across dense tables, and structured navigation around Dynamic UI rules per tenant.",
      },
      currentStatus: {
        heading: "Where the product stands today.",
        statusBadge: "In Progress — HR-First SaaS & Pilot Preparation",
        body: "Post-hackathon development is underway across two tracks: preparing the HR-first SaaS release (refining form UX, typography, and SEO readiness alongside engineering) and onboarding confirmed managed-service pilot partner PT Pixel Perdana Jaya.",
      },
      nextSteps: {
        heading: "Validation milestones ahead.",
        items: [
          {
            number: "01",
            title: "Test simplified sign-up & HR-first onboarding with SME users",
            description:
              "Observe whether business owners can register, add core staff, and review daily attendance without guided assistance.",
          },
          {
            number: "02",
            title: "Run live pilot deployment with PT Pixel's operational team",
            description:
              "Validate how Dynamic UI handles real service workflows, stock visibility, and client status handoffs in daily use.",
          },
          {
            number: "03",
            title: "Evaluate clarity & accuracy of GARDA's daily action prompts",
            description:
              "Measure whether owners trust and trigger GARDA's 1-click operational actions inside real shift and request scenarios.",
          },
        ],
      },
      keyTakeaway: {
        heading: "Key Takeaway",
        quote:
          "AI becomes genuinely useful when it sits inside the real workflow—not as a detached chat box.",
      },
    },
  },
  {
    id: "ngelola-document-platform",
    slug: "ngelola-document-platform",
    title: "Ngelola — Smart Document Hub",
    outcome: "94.2% task completion",
    tagline:
      "One-stop document management system simplifying document organization & workflow collaboration.",
    category: "Product Design",
    period: "2024 (Rakamin Capstone)",
    clientOrContext: "Rakamin Academy UI/UX Capstone",
    featured: true,
    // TODO(verify): constructer.ai not present in repo; Ngelola (Rakamin Academy UI/UX Capstone) retained as verified: true
    verified: true,
    imageAccent: "from-amber-500/20 via-orange-600/10 to-transparent",
    overview:
      "Ngelola is an end-to-end cloud document management platform engineered to resolve chaotic file archiving, lost attachments, and painful multi-stakeholder document approvals.",
    problem:
      "Users struggled with fragmented document storage across chat apps, cloud drives, and email attachments, resulting in an average 25 minutes lost per day searching for validated contracts.",
    solution:
      "Designed an intuitive 3-tier categorization engine with smart tag auto-suggestions, version history rollback, and 1-click legal approval flows with WCAG AA compliance.",
    deliverables: [
      "User Research & Empathy Maps",
      "Low-to-High Fidelity Prototypes",
      "Interactive Figma Design System",
      "Usability Testing Report",
    ],
    metrics: [
      { label: "Task Completion Rate", value: "94.2%" },
      { label: "Search Time Reduction", value: "68%" },
      { label: "System Usability Score", value: "86.5 (A+)" },
    ],
    tags: ["Product Design", "Figma", "Design System", "User Testing", "Web App"],
    media: {
      kind: "mockup",
      ref: "ngelola-document-platform",
    },
    caseStudyHref: "/work/ngelola-document-platform",
    features: [
      {
        title: "Intelligent Folder Clusters",
        description:
          "Adaptive organization with live permission tiers and tag grouping.",
        iconName: "FolderKanban",
      },
      {
        title: "1-Click Approval Matrix",
        description:
          "Seamless review checkpoints with audit trails for cross-functional teams.",
        iconName: "CheckCircle2",
      },
      {
        title: "Universal Instant Search",
        description:
          "OCR & meta-attribute fuzzy search to find contracts in under 2 seconds.",
        iconName: "Search",
      },
    ],
  },
  {
    id: "shin-touchless-ecosystem",
    slug: "shin-touchless-ecosystem",
    title: "Shin Tech — Touchless Product Ecosystem",
    outcome: "73K+ followers & +34.5% CTR",
    tagline:
      "End-to-end visual identity, brand guidelines & conversion-focused digital launch strategy.",
    category: "Brand Identity",
    period: "2024 - Present",
    clientOrContext: "PT Shin Teknologi Indonesia",
    featured: true,
    verified: true,
    imageAccent: "from-orange-500/25 via-amber-600/10 to-transparent",
    overview:
      "Spearheaded creative strategy and visual guidelines for revolutionary automotive touchless cleaning formulations and digital e-commerce presence.",
    problem:
      "Entering a saturated automotive care market required an authoritative, high-tech visual system to educate users on the safety of chemical touchless formulas.",
    solution:
      "Formulated complete brand architecture, high-impact packaging hierarchy for 5+ product tiers, and created 100+ conversion-optimized marketing assets.",
    deliverables: [
      "5+ Product Brand Guidelines",
      "Packaging & Label Engineering",
      "100+ High-Conversion Social Assets",
      "E-Commerce Landing Page UI",
    ],
    metrics: [
      { label: "Community Growth", value: "73K+ Followers" },
      { label: "Ad Click-Through Rate", value: "+34.5%" },
      { label: "Brand Recall Lift", value: "4.8 / 5.0" },
    ],
    tags: [
      "Brand Identity",
      "Packaging",
      "Design Direction",
      "E-Commerce",
      "Adobe Suite",
    ],
    media: {
      kind: "mockup",
      ref: "shin-touchless-ecosystem",
    },
    caseStudyHref: "/work/shin-touchless-ecosystem",
    features: [
      {
        title: "Dynamic Visual Hierarchy",
        description:
          "Engineered color-coded pH safety labels and clear dilution infographics.",
        iconName: "Layers",
      },
      {
        title: "Social Growth Engine",
        description:
          "Produced motion clips & editorial carousel layouts driving high engagement.",
        iconName: "TrendingUp",
      },
      {
        title: "Omnichannel Guidelines",
        description:
          "Unified print, digital ads, and apparel merchandise under one design manual.",
        iconName: "BookOpen",
      },
    ],
  },
  {
    id: "credit-risk-management",
    slug: "credit-risk-management",
    title: "Credit Risk Management Dashboard",
    outcome: "Concept Case Study · In Exploration",
    tagline:
      "Self-initiated enterprise risk decision engine translating risk score, AI confidence, role permissions, and audit trail into an explainable review workflow.",
    category: "Product Design",
    period: "2026 · Concept Exploration",
    clientOrContext: "Concept Case Study · Self-Initiated",
    role: "UI/UX & Design System (Self-Initiated Concept)",
    roleScope:
      "Risk Decision Logic, Confidence Thresholds, Role Permission Matrix, 5-Branch Decision Tree & Dashboard UI System",
    status: "In Exploration (Logic & UI System)",
    featured: true,
    verified: true,
    imageAccent: "from-sky-500/20 via-blue-600/10 to-transparent",
    overview:
      "An explainable enterprise risk decision engine translating risk score, AI confidence, role permissions, and audit trail into one structured approval workflow.",
    problem:
      "Enterprise finance and risk teams face inconsistent approve/reject decisions without clear rules on when to trust AI, when human review is mandatory, and who is authorized to override. The design goal is to give risk analysts decision clarity within ~30 seconds without sacrificing accuracy or compliance.",
    solution:
      "Designed a rule-based decision system pairing a 0–100 Risk Score (6 data sources) with a 0–100% AI Confidence Threshold inside a 4-quadrant matrix, governed by explicit automation guardrails, mandatory override justification, a 4-role permission matrix, a 5-branch decision tree, and a 5-level information architecture.",
    deliverables: [
      "Risk Score & Confidence Matrix",
      "5-Branch Decision Tree & Guardrails",
      "4-Role Permission & Override Governance",
      "5-Level IA & Dashboard UI System",
    ],
    metrics: [
      { label: "Case Study Type", value: "Self-Initiated" },
      { label: "Decision Clarity Target", value: "~30s Design Goal" },
      { label: "Current Stage", value: "In Exploration" },
    ],
    tags: [
      "Concept Case Study",
      "Enterprise UX",
      "Design System",
      "AI Guardrails",
      "Figma",
    ],
    media: {
      kind: "image",
      ref: "/projects/credit-risk/credit-risk-overview.png",
    },
    caseStudyHref: "/work/credit-risk-management",
    features: [
      {
        title: "Risk Score × AI Confidence Matrix",
        description:
          "Pairs a 0–100 multi-source risk score with a 0–100% AI confidence threshold so uncertainty is never hidden behind a single number.",
        iconName: "PieChart",
      },
      {
        title: "Automation Guardrails & Override Audit",
        description:
          "Routes gray-area cases to manual review and enforces role boundaries plus written justification whenever a recommendation is overridden.",
        iconName: "ShieldCheck",
      },
      {
        title: "5-Branch Decision Tree & 5-Level IA",
        description:
          "Maps every incoming transaction path from risk scoring through escalation, decision logging, and post-decision monitoring.",
        iconName: "GitBranch",
      },
    ],
    caseStudy: {
      overview: {
        heading: "Logic before interface.",
        lead: "A self-initiated concept case study exploring how enterprise finance and risk teams can make high-stakes approval decisions with AI transparency.",
        body: "Credit Risk Management Dashboard is a risk decision engine translating risk score, AI confidence, role permissions, and audit trail into an explainable workflow. Rather than treating AI scoring as a black box, every UI state surfaces why a case was flagged, how certain the model is, and who holds authority to act.",
      },
      challenge: {
        heading: "Inconsistent decisions when AI certainty and override rules are unclear.",
        lead: "Without explicit decision rules, teams struggle to balance automation speed against compliance and human accountability.",
        body: "Finance and risk teams face inconsistent approve/reject decisions when interfaces hide how a risk score was formed or leave no clear boundary between when to trust AI, when to require human review, and who can override a recommendation. The design goal for this concept is to give risk analysts decision clarity within ~30 seconds without sacrificing accuracy or compliance.",
        designGoal: {
          value: "~30s Design Goal",
          label: "Target decision clarity per case without sacrificing accuracy or compliance",
          note: "Framed strictly as an unvalidated design goal — direct testing with practicing risk analysts is planned next.",
        },
      },
      discovery: {
        heading: "Structuring decision rules before designing visual components.",
        items: [
          {
            number: "01",
            title: "Deconstructing risk score factors",
            description:
              "Identified five core risk contributors—debt-to-income ratio, cash flow volatility, vendor history compliance, fraud flag signals, and document inconsistency—aggregated across six data sources.",
          },
          {
            number: "02",
            title: "Mapping risk vs. AI confidence",
            description:
              "Separated risk severity from AI model certainty so low-confidence predictions in gray areas are never treated the same as high-confidence signals.",
          },
          {
            number: "03",
            title: "Defining role permissions & edge cases",
            description:
              "Established strict can/cannot boundaries across four enterprise roles and walked through edge-case branches where manual review, escalation, or override justification applies.",
          },
        ],
      },
      coreInsight: {
        heading: "Core Insight",
        label: "Core Synthesis",
        quote:
          "A risk score alone isn't enough to act. AI confidence and human authority must be visible at the moment of decision.",
        attribution:
          "Synthesized from self-initiated enterprise risk logic & role-governance modeling",
      },
      findingsVsHypotheses: {
        heading: "Separating mapped system logic from hypotheses still awaiting user testing.",
        findingsLabel: "Mapped System Findings",
        findings: [
          "Five core risk contributors mapped across financial metrics, behavioral signals, vendor compliance history, fraud indicators, and document inconsistency.",
          "Five-branch decision tree tested conceptually against edge-case scenarios so ambiguous transactions do not fall into silent automation.",
          "Role and override rules defined across four roles with mandatory written justification to keep every exception auditable.",
        ],
        hypotheses: [
          "A two-axis matrix pairing Risk Score with AI Confidence speeds up analyst interpretation toward the ~30s decision clarity design goal.",
          "Mandatory written justification and secondary approval preserve override accountability without blocking legitimate escalations.",
        ],
      },
      exploration: {
        heading: "Four structural mechanisms explored before high-fidelity UI.",
        items: [
          {
            number: "01",
            title: "Four-Quadrant Matrix",
            summary:
              "Maps Low/High Risk against Low/High AI Confidence so analysts immediately distinguish routine low-risk approvals from ambiguous anomalies.",
          },
          {
            number: "02",
            title: "Confidence Thresholds",
            summary:
              "Classifies AI certainty into Low (<60%), Moderate (60–84%), and High (≥85%) confidence bands to expose model ambiguity at a glance.",
          },
          {
            number: "03",
            title: "Automation Guardrails",
            summary:
              "Limits auto-approval and auto-rejection to clear high-confidence zones while routing every gray area to human investigation.",
          },
          {
            number: "04",
            title: "Audit Decision Log",
            summary:
              "Captures every recommendation, analyst action, optional override, and written justification inside an immutable decision timeline.",
          },
        ],
      },
      designDecisions: {
        heading: "Every interface rule responds to a concrete decision risk.",
        pairs: [
          {
            number: "01",
            problem: "Single score hides uncertainty.",
            response:
              "Pair risk score with AI confidence in a decision matrix so analysts see both risk severity and model certainty before acting.",
          },
          {
            number: "02",
            problem: "Automation is risky on ambiguous cases.",
            response:
              "Add explicit guardrails routing gray areas—such as low risk with low confidence or medium risk—directly to manual review.",
          },
          {
            number: "03",
            problem: "Overrides are hard to audit.",
            response:
              "Restrict actions by role and require written justification with secondary Finance Manager approval whenever an AI recommendation is overridden.",
          },
        ],
      },
      solution: {
        heading: "From decision logic and guardrails to an explainable dashboard system.",
        lead: "Every UI view—Risk Overview, Queue Management, Case Detail, and Decision Log—is anchored directly to the underlying scoring structure, confidence thresholds, role matrix, and five-branch decision tree.",
        decisionArchitecture: {
          riskScore: {
            heading: "01 · Risk Score Structure (0–100 from 6 Data Sources)",
            summary:
              "Aggregates risk signals across six input sources into three operational bands so analysts immediately see both the score and the contributing drivers.",
            sources: [
              "Financial metrics",
              "Behavioral signals",
              "Vendor history compliance",
              "Fraud indicators",
              "Document consistency",
              "External data validation",
            ],
            tiers: [
              {
                range: "0–39",
                label: "Low Risk",
                meaning: "Stable profile with low default signals; eligible for automated approval only when AI confidence is high.",
              },
              {
                range: "40–69",
                label: "Medium Risk",
                meaning: "Mixed signals requiring manual review by a Risk Analyst and supporting document verification.",
              },
              {
                range: "70–100",
                label: "High Risk",
                meaning: "Elevated risk or fraud anomaly indicators; routed to flag or fraud investigation and escalated review.",
              },
            ],
          },
          confidenceThreshold: {
            heading: "02 · AI Confidence Threshold (0–100%)",
            summary:
              "Separates model certainty from risk severity so uncertain AI outputs cannot trigger automated execution.",
            tiers: [
              {
                range: "<60%",
                label: "Low Confidence",
                meaning: "Inconclusive or conflicting data signals; blocked from automation and routed to analyst investigation.",
              },
              {
                range: "60–84%",
                label: "Moderate Confidence",
                meaning: "Partial pattern alignment; requires human verification of supporting records before decision.",
              },
              {
                range: "≥85%",
                label: "High Confidence",
                meaning: "Strong signal consistency; eligible for guardrail-governed execution or fast-tracked analyst review.",
              },
            ],
          },
          quadrantMatrix: {
            heading: "03 · Business Interpretation 4-Quadrant Matrix",
            summary:
              "Combines Risk Score and AI Confidence into four explicit operational outcomes.",
            quadrants: [
              {
                condition: "Low Risk + High Confidence",
                action: "Auto-Approve (Guardrail-Eligible)",
                rationale: "Clear low-risk profile with high model certainty; logged automatically to the audit trail.",
              },
              {
                condition: "Low Risk + Low Confidence",
                action: "Manual Review Required",
                rationale: "Even a low score cannot auto-clear when data is incomplete or conflicting.",
              },
              {
                condition: "Medium Risk / Moderate Confidence",
                action: "Analyst Review & Verification",
                rationale: "Gray-area zone where analysts inspect transaction context, documents, and similar cases.",
              },
              {
                condition: "High Risk + Low or High Confidence",
                action: "Investigation & Escalated Review",
                rationale: "Routes to Flag Investigation (low confidence) or Fraud Investigation (high confidence) before escalated sign-off.",
              },
            ],
          },
          automationGuardrails: {
            heading: "04 · Explicit Automation Guardrails",
            rules: [
              "Auto-approve is permitted only for Low Risk cases paired with High Confidence (≥85%) and zero active fraud flags.",
              "Any Medium Risk case or Low Confidence (<60%) prediction is automatically blocked from unassisted execution and routed to manual review.",
              "High Risk transactions enter structured Flag or Fraud Investigation with escalated review before final logging.",
            ],
          },
          manualReviewRules: {
            heading: "05 · Manual Review & Action Rules",
            actions: [
              "Approve — Clear transaction with full audit log entry",
              "Reject — Decline transaction with documented risk reason",
              "Escalate — Route to Finance Manager for secondary review",
              "Hold — Pause case and request additional supporting data",
            ],
            overrideRule:
              "Mandatory Override Justification: Whenever a recommendation is overridden, the system requires a written rationale and locks final sign-off to secondary Finance Manager authorization (4-eyes principle) stored permanently in the Decision Log.",
          },
          rolePermissions: {
            heading: "06 · Role Permission Matrix (4 Roles)",
            roles: [
              {
                role: "Finance Officer",
                focus: "Data Intake & Submission",
                can: "View intake queue, submit transactions, attach supporting documents",
                cannot: "Execute approve, reject, or override decisions",
              },
              {
                role: "Risk Analyst",
                focus: "Case Investigation & Review",
                can: "Investigate queue, approve, reject, escalate, hold / request data",
                cannot: "Finalize a policy override without manager approval",
              },
              {
                role: "Finance Manager",
                focus: "Supervision & 4-Eyes Approval",
                can: "Perform all analyst actions plus secondary approval on escalations and overrides",
                cannot: "Modify system-wide scoring weights or confidence thresholds",
              },
              {
                role: "System Admin",
                focus: "Model & Threshold Governance",
                can: "Configure confidence thresholds, guardrail rules, and user roles",
                cannot: "Approve, reject, or override live customer transactions",
              },
            ],
          },
          decisionTree: {
            heading: "07 · 5-Branch Decision Tree",
            summary:
              "Traces every transaction from intake and AI scoring across five deterministic branches into decision logging, optional override, and permanent audit storage.",
            branches: [
              {
                branch: "Branch 01 · Low Risk Score",
                path: "Auto Approval → Decision Logged → Audit Trail Stored",
              },
              {
                branch: "Branch 02 · Low Risk + Low Confidence",
                path: "Manual Review → Analyst Approve / Reject → Decision Logged → Override (Optional)",
              },
              {
                branch: "Branch 03 · Medium Risk Score",
                path: "Manual Review by Analyst → Approve / Reject → Decision Logged → Override (Optional)",
              },
              {
                branch: "Branch 04 · High Risk + Low Confidence",
                path: "Flag Investigation → Analyst Investigation → Escalated Review → Approve / Reject → Decision Logged",
              },
              {
                branch: "Branch 05 · High Risk + High Confidence",
                path: "Fraud Investigation → Escalated Review → Approve / Reject → Decision Logged → Override (Optional)",
              },
            ],
          },
          informationArchitecture: {
            heading: "08 · 5-Level Information Architecture",
            levels: [
              {
                level: "Level 01",
                title: "Authentication",
                items: ["Role-scoped sign-in and permission enforcement"],
              },
              {
                level: "Level 02",
                title: "Dashboard (Risk Overview)",
                items: ["Queue Summary", "SLA & Breach Alerts", "Today Performance", "Risk Distribution Snapshot"],
              },
              {
                level: "Level 03",
                title: "Queue Management",
                items: ["Urgency & SLA Filters", "Risk & Timer Sorting", "Open Case Action"],
              },
              {
                level: "Level 04",
                title: "Case Detail",
                items: ["Summary", "Transaction Detail", "Customer Profile", "Similar Case", "Risk Analysis", "Document"],
              },
              {
                level: "Level 05",
                title: "Decision & Post-Decision Monitoring",
                items: ["Approve / Reject / Escalate / Hold", "Decision Log & Audit Trail", "Escalated & Hold Monitoring", "Reminders & Overdue Status"],
              },
            ],
          },
        },
        media: [
          {
            src: "/projects/credit-risk/credit-risk-overview.png",
            alt: "Credit Risk Management Dashboard Risk Overview UI showing Total Exposure, High Risk Cases, Manual Review Rate, and Pending Cases with Risk Score and AI Confidence",
            caption: "Risk Overview — High-priority SLA cards pairing Risk Score (0–100) with AI Confidence (%) and key risk factors.",
            width: 1448,
            height: 1086,
            fit: "cover",
            tone: "dark",
          },
          {
            src: "/projects/credit-risk/credit-risk-queue-decision-log.jpg",
            alt: "Credit Risk UI system screens displaying Queue Management table, Risk Overview KPIs, and Decision Log audit trail",
            caption: "Queue Management, Dashboard & Decision Log — SLA priority queue, accuracy snapshot, and traceable audit trail.",
            width: 1920,
            height: 1080,
            fit: "contain",
            tone: "dark",
          },
          {
            src: "/projects/credit-risk/credit-risk-decision-tree.jpg",
            alt: "5-Branch Risk Decision Logic flowchart mapping Low Risk, Low Risk plus Low Confidence, Medium Risk, High Risk plus Low Confidence, and High Risk plus High Confidence to Decision Logged and Audit Trail Stored",
            caption: "5-Branch Decision Tree — Deterministic routing from AI risk scoring through manual review, escalation, optional override, and audit trail storage.",
            width: 8608,
            height: 6304,
            fit: "contain",
            tone: "light",
          },
          {
            src: "/projects/credit-risk/credit-risk-information-architecture.jpg",
            alt: "5-Level Information Architecture diagram from Authentication and Dashboard to Queue Management, Case Detail, Decision, and Post-Decision Monitoring",
            caption: "5-Level Information Architecture — Full system flow from Authentication and Risk Overview down to Case Detail and Post-Decision Monitoring.",
            width: 9152,
            height: 9088,
            fit: "contain",
            tone: "light",
          },
        ],
      },
      currentStatus: {
        heading: "Where the concept stands today.",
        statusBadge: "Concept Case Study · In Exploration (Logic & UI System)",
        body: "The core decision logic system—risk score segmentation, AI confidence thresholds, four-quadrant matrix, automation guardrails, role permission matrix, five-branch decision tree, and five-level information architecture—has been designed and stress-tested against edge-case branches. The dashboard visual system and remaining UI states are progressing iteratively.",
      },
      nextSteps: {
        heading: "Validation milestones needed next.",
        items: [
          {
            number: "01",
            title: "Validate directly with risk analysts",
            description:
              "Review the Risk Overview, Queue Management, and Decision Log workflows with practicing enterprise risk analysts to verify mental-model alignment and edge-case coverage.",
          },
          {
            number: "02",
            title: "Test readability against the ~30s decision goal",
            description:
              "Run structured comprehension sessions to test whether analysts can interpret Risk Score, AI Confidence, and required action within the ~30s design goal.",
          },
          {
            number: "03",
            title: "Complete remaining dashboard visual states",
            description:
              "Finish high-fidelity Case Detail tabs, override justification modals, and post-decision monitoring views in Figma.",
          },
        ],
      },
      keyTakeaway: {
        heading: "Key Takeaway",
        label: "Concept Reflection",
        quote:
          "For high-stakes products, good design isn't oversimplifying the logic—it's making the complexity explainable.",
        attribution:
          "Credit Risk Management Dashboard · Concept Case Study (Self-Initiated)",
      },
    },
  },
  {
    id: "creator-asset-marketplace",
    slug: "creator-asset-marketplace",
    title: "Creator Vault — 150+ Monthly Asset Engine",
    outcome: "250K+ global downloads",
    tagline:
      "Scalable modular templates and visual asset packs for Canva, Freepik & CapCut creator networks.",
    category: "Design System",
    period: "2022 - 2024",
    clientOrContext: "Dika's Studio - Bogor",
    featured: false,
    verified: true,
    imageAccent: "from-orange-500/20 via-purple-600/10 to-transparent",
    overview:
      "Engineered scalable design templates, sticker packs, and social media layout engines calibrated for global creators and commercial marketplace appeal.",
    problem:
      "Meeting stringent monthly publishing quotas while maintaining distinct aesthetic quality and ease of user customization.",
    solution:
      "Developed an atomic asset pipeline and reusable vector grid system, standardizing typography, layout ratios, and color swatches.",
    deliverables: [
      "150+ Monthly Market Assets",
      "Canva & Freepik Verified Packs",
      "Motion Overlay Elements",
      "Vector Sticker Kits",
    ],
    metrics: [
      { label: "Monthly Output", value: "150+ Assets" },
      { label: "Marketplace Approval Rate", value: "98.8%" },
      { label: "Global Downloads", value: "250K+" },
    ],
    tags: [
      "Template System",
      "Canva Creator",
      "Freepik",
      "Vector Illustration",
      "CapCut",
    ],
    media: {
      kind: "mockup",
      ref: "creator-asset-marketplace",
    },
    caseStudyHref: "/work/creator-asset-marketplace",
    features: [
      {
        title: "Atomic Modular Grid",
        description:
          "Rapidly interchangeable typography and color schemes for creators.",
        iconName: "Grid",
      },
      {
        title: "Cross-Platform Fidelity",
        description:
          "Flawless rendering across SVG, PNG, EPS, and video overlay formats.",
        iconName: "Sparkles",
      },
      {
        title: "Trend Forecasting",
        description:
          "Data-informed aesthetic updates matching viral social design trends.",
        iconName: "BarChart3",
      },
    ],
  },
];

/**
 * Returns only verified work items for production rendering.
 */
export function getVisibleWork(): WorkItem[] {
  return WORK_ITEMS.filter((item) => item.verified).map((item) => {
    if (item.slug !== "ngelola-document-platform") return item;
    // Retain the source record while the quantitative claims await evidence.
    return {
      ...item,
      outcome: item.clientOrContext,
      problem: "Users struggled with fragmented document storage across chat apps, cloud drives, and email attachments.",
      solution: "Designed a categorization system with smart tag suggestions, version history, and legal approval flows.",
      metrics: [],
      features: item.features.map((feature) => feature.iconName === "Search" ? {
        ...feature,
        description: "OCR and fuzzy search using document metadata.",
      } : feature),
    };
  });
}

// Anvieo can lead when an original design export is approved.
const SELECTED_WORK = ["credit-risk-management", "anvieo", "ngelola-document-platform"];

export function getSelectedWork(): WorkItem[] {
  const items = getVisibleWork();
  return SELECTED_WORK.flatMap((slug) => items.filter((item) => item.slug === slug));
}

export function getAdditionalWork(): WorkItem[] {
  return getVisibleWork().filter((item) => !SELECTED_WORK.includes(item.slug));
}
