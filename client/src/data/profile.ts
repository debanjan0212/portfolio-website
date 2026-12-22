/**
 * Single source of truth. The page renders from this, and the AI agent is
 * grounded on this, so the two can never disagree.
 */

/** Career start: Capgemini, August 2018. Derived so it never goes stale. */
const CAREER_START = new Date("2018-08-09")

function yearsOfExperience(): string {
  const now = new Date()
  let y = now.getFullYear() - CAREER_START.getFullYear()
  const beforeAnniversary =
    now.getMonth() < CAREER_START.getMonth() ||
    (now.getMonth() === CAREER_START.getMonth() && now.getDate() < CAREER_START.getDate())
  if (beforeAnniversary) y -= 1
  return `${y}+`
}

export const profile = {
  name: "Debanjan Das",
  first: "Debanjan",
  role: "Senior Site Reliability Engineer",
  company: "Hitachi Digital Services",
  location: "Bengaluru, India",
  email: "itsme.deb1995@gmail.com",
  linkedin: "https://www.linkedin.com/in/debanjan0212/",
  github: "https://github.com/debanjan0212",
  site: "debanjansre.online",
  years: yearsOfExperience(),
  tagline: "Reliability for systems that think",
  intro:
    "I build the observability and reliability layer underneath large systems — most recently the telemetry platform for an agentic AI product, and before that full-stack APM instrumentation for a large North American automotive client.",
  /** The same person, said twice: once for anyone, once for engineers. */
  summary: {
    simple:
      "I keep big software systems running, and I build AI helpers that fix problems without being allowed to break things.",
    technical:
      "I build the observability and reliability layer under large systems, and open-source agents that do SRE work behind hard guardrails.",
  },
  /** The first-screen employer row, newest first. Short names, as people say them. */
  employers: ["Hitachi", "Signeasy", "TransUnion", "TCS", "Capgemini"],
}

export type Role = {
  company: string
  title: string
  period: string
  location: string
  blurb: string
  /** One sentence anyone can follow. */
  plain: string
  points: string[]
  stack: string[]
}

export const roles: Role[] = [
  {
    company: "Hitachi Digital Services",
    title: "Senior Site Reliability Engineer, SRE Transformation",
    period: "Dec 2025 – Present",
    location: "Bengaluru, India",
    blurb:
      "Full-stack observability for a large North American automotive client, then the backend-agnostic telemetry platform for Hitachi's Operational Agentic AI product, which is now onboarded by 5 clients and going multi-cloud across Azure, AWS and GCP.",
    plain:
      "I build the monitoring layer for an AI product that helps IT teams find and fix problems, and I am setting the same product up on Google Cloud.",
    points: [
      "Delivered a backend-agnostic observability platform for the OAA agentic AI platform — 18 managed microservices and around 8 operational agents, alongside Confluent Kafka, PostgreSQL, Redis and App Gateway",
      "Led DataDog APM and RUM instrumentation across 9 client applications spanning 200+ repositories on Lambda, ECS Fargate and EKS Fargate — Java backends and Angular frontends",
      "Onboarded 5 clients onto the OAA platform and drive continuous delivery, security and SRE practices across their environments",
      "Leading the GCP build of the platform from scratch as OAA becomes cloud-agnostic across Azure, AWS and GCP — a private GKE cluster on a shared VPC, OpenTofu modules and an approval-gated pipeline mirroring the Azure baseline",
      "Run platform engineering and DevOps on private AKS: Gitflow releases (develop, release branches, GA tags), Helm charts with CalVer versions, and GitOps delivery through Argo CD",
      "Worked on the migration from Azure Container Apps to AKS, with clusters, per-environment namespaces, Key Vault, managed identities and private endpoints built in OpenTofu",
      "Maintain CI/CD pipelines that build, test, scan, sign and push images, then write the new tag and digest back to GitOps for Argo CD to deploy, now extending to GCP and AWS",
      "Built pre-merge infrastructure guardrails with tests, including a check that validates secret-store references against the OpenTofu plan, alongside secret-leak and security scanning",
      "Built the observability layer of the in-house agent SDK: multi-framework coverage, end-to-end distributed traces, metrics, and structured logging on a consistent event/action taxonomy",
      "Instrumented the platform end to end, including telemetry artifact collection and export, so a run can be followed from the first request through every agent that touched it",
      "OpenTelemetry gateway collector configuration, deployed on AKS — cloud-agnostic by design, so the same approach carries to AWS or GCP with the SDK added",
      "Multi-exporter routing so customers send telemetry to their own vendor backend or the bundled LGTM stack, with no application changes",
      "Made agent topologies, and the context and intent behind each operational query, visible to the people running the system — so they can see what broke and what is likely to break next",
      "Built an email-to-DataDog ingestion pipeline processing 15,000–18,000 incident emails a day at 1,000 per 8-minute cycle, cutting triage from hours of manual work to near-real-time routing",
      "Shipped ~180 monitors wired to ServiceNow webhooks and PagerDuty, replacing email-based triage entirely",
      "Removed 5–6 hours of daily manual health-check toil through Python and Bash automation",
    ],
    stack: ["Azure AKS", "GKE", "OpenTofu", "Helm", "Argo CD", "OpenTelemetry", "DataDog", "LGTM", "Python"],
  },
  {
    company: "Signeasy",
    title: "Senior Site Reliability Engineer, Infrastructure Automation & Cost",
    period: "Jan 2025 – Dec 2025",
    location: "Bengaluru, India",
    blurb:
      "Infrastructure automation and cost work across a digital signature platform running 30+ microservices on AWS.",
    plain:
      "I made releases faster and cheaper for a digital-signature product.",
    points: [
      "Cut average Docker image size from 850MB to 320MB (62%) across 30+ microservices using multi-stage builds, Alpine bases and layer caching",
      "Migrated CI/CD to GitHub Actions with parallel jobs and caching — build times from 18 minutes to 9 (50%), and roughly 30% off CodeBuild costs",
      "Moved 30+ services from raw Kubernetes manifests to standardised Helm charts, improving release consistency and rollback reliability",
      "Led SOC 2 and HIPAA compliance with the admin and IT teams, keeping controls and evidence in sync for auditors through Vanta with AWS",
      "Ran the annual DR exercise, failing data flow over from us-east-1 to us-west-2 with scripted procedures",
      "Part of a 3-person team targeting a 25% AWS reduction through Kong API Gateway migration and rightsizing",
    ],
    stack: ["AWS", "EKS", "GitHub Actions", "Helm", "Terraform", "DataDog", "Kong"],
  },
  {
    company: "TransUnion (Neustar)",
    title: "Developer, SRE & Network Infrastructure",
    period: "Dec 2022 – Jan 2025",
    location: "Bengaluru, India",
    blurb:
      "Order Management System infrastructure for $1B+ revenue telecom clients in the US.",
    plain:
      "I moved a telecom ordering system from old servers to Kubernetes without stopping it.",
    points: [
      "Migrated 800+ servers from on-premises to private EKS clusters",
      "Executed 200+ production deployments at a 99.8% success rate, handling 50+ releases a week",
      "Built monitoring for 50+ microservices and 100+ applications on ELK, Prometheus and Grafana",
      "Led the OS migration from CentOS/RHEL to AlmaLinux across production",
      "Wrote Ansible playbooks that cut manual configuration work by 75%",
      "Carried 24/7 on-call for telecom port-in/port-out operations",
    ],
    stack: ["AWS EKS", "Kubernetes", "ELK", "Prometheus", "Ansible", "AlmaLinux"],
  },
  {
    company: "Tata Consultancy Services",
    title: "System Engineer, Platform Automation",
    period: "Dec 2021 – Dec 2022",
    location: "Bengaluru, India",
    blurb: "Built 'Kanryo', a GitOps-based SaaS platform, while mentoring 15 engineers.",
    plain:
      "I led a small platform that let teams ship their software through Git.",
    points: [
      "Led development of Kanryo on Kubernetes, Rancher, OpenShift, GitHub Actions and ArgoCD",
      "Cut Jenkins build times from 45 minutes to 20 (56%) through caching and pipeline streamlining",
      "Built Azure AKS clusters with Terraform and extended Prometheus/Grafana with custom alerting",
    ],
    stack: ["Kubernetes", "ArgoCD", "Rancher", "OpenShift", "Terraform", "Azure AKS"],
  },
  {
    company: "Capgemini",
    title: "Associate Consultant, Infrastructure & Observability",
    period: "Aug 2018 – Nov 2021",
    location: "Mumbai, Bangalore, Chennai",
    blurb: "Enterprise observability for a national postal client, plus a Kafka-based big data platform.",
    plain:
      "I replaced an old monitoring system for a national postal client with a modern one.",
    points: [
      "Architected the enterprise-wide ELK migration off legacy Nagios for a national postal client — 40% lower operational cost, 60% faster incident resolution",
      "Led a 10-member support team at 99.5% SLA compliance",
      "Designed a Kafka-based big data cluster for US mail processing, onboarding 8 enterprise clients in 6 months",
      "Established ITIL incident, change and problem management via ServiceNow; introduced SonarQube and Nexus",
    ],
    stack: ["ELK", "Kafka", "Nagios", "Logstash", "ServiceNow", "SonarQube"],
  },
]

export const skillGroups = [
  {
    label: "Cloud & Infrastructure",
    items: [
      "AWS (EKS, ECS Fargate, Lambda, VPC, IAM, CloudFront, API Gateway, Route53)",
      "Azure (AKS, Container Apps, App Gateway, Confluent Kafka)",
      "GCP",
      "Kubernetes",
      "Docker",
      "OpenShift",
      "Rancher",
      "Helm",
      "Terraform",
      "Terragrunt",
      "Pulumi",
      "Ansible",
      "Kong API Gateway",
    ],
  },
  {
    label: "Observability",
    items: [
      "OpenTelemetry (Collector, Contrib, SDK instrumentation)",
      "DataDog (APM, RUM, Logs, Monitors)",
      "Prometheus",
      "Grafana",
      "Loki",
      "Tempo",
      "Mimir",
      "ELK / OpenSearch",
      "PagerDuty",
      "ServiceNow webhooks",
    ],
  },
  {
    label: "DevOps & Automation",
    items: [
      "Jenkins",
      "ArgoCD",
      "GitHub Actions",
      "GitOps",
      "GitLab",
      "CI/CD pipeline development",
      "Python",
      "Bash",
      "Linux administration",
    ],
  },
  {
    label: "Practices",
    items: [
      "SLI / SLO / SLA",
      "Error budgets",
      "Incident management",
      "Toil reduction",
      "SOC2 / HIPAA",
      "ITIL",
      "FinOps & cost optimisation",
      "RBAC",
    ],
  },
]

export type Project = {
  title: string
  org: string
  period: string
  summary: string
  metrics: { value: string; label: string }[]
  tags: string[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: "Backend-agnostic observability for an agentic AI platform",
    org: "Hitachi Digital Services",
    period: "2026 — Delivered",
    summary:
      "A plug-and-play OpenTelemetry architecture for the OAA agentic platform: the observability layer of the in-house agent SDK, giving end-to-end traces, metrics and structured logging, behind a gateway collector on AKS. Telemetry routes to any vendor backend or a bundled LGTM stack with no application changes, and the design is cloud-agnostic — the same approach carries to AWS or GCP. I did not build the agents; I made them observable, so the people running them can see what broke and why.",
    metrics: [
      { value: "18", label: "microservices instrumented" },
      { value: "8", label: "operational agents traced" },
    ],
    tags: ["OpenTelemetry", "Azure AKS", "LGTM", "Kafka", "Helm", "Python"],
    featured: true,
  },
  {
    title: "Automotive client, full-stack APM & RUM instrumentation",
    org: "Hitachi Digital Services",
    period: "2025 — 2026",
    summary:
      "DataDog APM and RUM across 9 client applications and 200+ repositories on Lambda, ECS Fargate and EKS Fargate, with ~180 monitors wired into ServiceNow and PagerDuty.",
    metrics: [
      { value: "200+", label: "repositories" },
      { value: "~180", label: "monitors shipped" },
    ],
    tags: ["DataDog", "Java", "Angular", "AWS Lambda", "ECS Fargate"],
  },
  {
    title: "Incident email ingestion pipeline",
    org: "Automotive client, North America",
    period: "2025 — 2026",
    summary:
      "Cron-driven ingestion of 15,000–18,000 daily incident emails into DataDog at 1,000 per 8-minute cycle, with Grok parsing and reference-table enrichment to kill false positives and duplicates.",
    metrics: [
      { value: "18k", label: "emails a day" },
      { value: "hours → minutes", label: "triage time" },
    ],
    tags: ["Python", "DataDog API", "Grok", "Automation"],
  },
  {
    title: "Kubernetes migration at scale",
    org: "TransUnion",
    period: "2023 — 2024",
    summary:
      "800+ servers moved from on-premises to private EKS clusters for $1B+ revenue telecom clients, across 200+ production releases.",
    metrics: [
      { value: "800+", label: "servers migrated" },
      { value: "99.8%", label: "deployment success" },
    ],
    tags: ["AWS EKS", "Kubernetes", "Ansible", "Prometheus"],
  },
  {
    title: "CI/CD and image size optimisation",
    org: "Signeasy",
    period: "2025",
    summary:
      "Docker images down from 850MB to 320MB across 30+ microservices, and build times from 18 minutes to 9 via GitHub Actions with parallel execution.",
    metrics: [
      { value: "62%", label: "smaller images" },
      { value: "~30%", label: "lower build cost" },
    ],
    tags: ["Docker", "GitHub Actions", "Helm", "AWS"],
  },
  {
    title: "ELK enterprise migration",
    org: "Capgemini / postal client",
    period: "2020 — 2021",
    summary:
      "Replaced legacy Nagios with an ELK stack across a national postal client's infrastructure, and onboarded 8 enterprise clients onto a Kafka-based big data cluster within six months.",
    metrics: [
      { value: "40%", label: "cost reduction" },
      { value: "60%", label: "faster resolution" },
    ],
    tags: ["ELK", "Logstash", "Kafka", "Nagios"],
  },
]

/** Open-source builds. Personal work, no employer code or internal names. */
export type LabProject = {
  name: string
  kicker: string
  summary: string
  proof: { value: string; label: string }[]
  tags: string[]
  repo?: string
}

export const lab: LabProject[] = [
  {
    name: "Argus",
    kicker: "AI SRE agent over MCP",
    summary:
      "An alert fires. Argus investigates through MCP tools over Prometheus, Loki, Tempo and Kubernetes, finds the root cause and proposes the fix as a GitOps pull request. It never writes to the cluster. Guardrails cover read-only tool gating, change limits, secret redaction and prompt-injection detection, and a rule-based runbook mode takes over when the LLM is down.",
    proof: [
      { value: "5/5", label: "recorded incidents passed in CI evals" },
      { value: "0", label: "direct writes to the cluster" },
    ],
    tags: ["MCP", "Prometheus", "Loki", "Tempo", "Kubernetes", "GitOps", "Python"],
    repo: "https://github.com/debanjan0212/argus-sre-agent",
  },
  {
    name: "IntentOps",
    kicker: "Cloud-agnostic platform agent",
    summary:
      "Describe a service in one YAML file, or in plain English. IntentOps works out capacity, the error budget and SLO burn-rate alerts, runs policy checks, compares cost per cloud, and ships a canary that rolls itself back on an SLO breach. Statistics decide the rollback; the model only explains it.",
    proof: [
      { value: "5", label: "targets: EKS, GKE, AKS, bare metal, kind" },
      { value: "1", label: "YAML profile to add a new cloud" },
    ],
    tags: ["SLOs", "Argo Rollouts", "External Secrets", "Gateway API", "MCP", "GitHub Action"],
    repo: "https://github.com/debanjan0212/intentops",
  },
  {
    name: "agent-harness-sdk",
    kicker: "Agent SDK: read, analyse, decide, act",
    summary:
      "A Python SDK for operational AI agents. Every agent reads with read-only tools, analyses, decides on one action, and acts only after policy written in code and a human approval allow it, with secret redaction, prompt-injection checks and budgets built in. OpenTelemetry traces, metrics, logs and events come out automatically. DeepSeek is the default model, and Incident Commander, a reference incident-management bot, is built on top.",
    proof: [
      { value: "6", label: "agent frameworks it plugs into, plus MCP and Harness.io" },
      { value: "4", label: "steps, with human approval before any change" },
    ],
    tags: ["Python", "OpenTelemetry", "DeepSeek", "LangGraph", "MCP", "Helm"],
    repo: "https://github.com/debanjan0212/agent-harness-sdk",
  },
]

export const education = {
  degree: "B.Tech, Electrical and Electronics Engineering",
  school: "Vellore Institute of Technology (VIT), Vellore",
  period: "2014 to 2018",
  detail: "CGPA 8.48/10, First Class with Distinction",
  extra:
    "Published a research paper on emotion recognition using machine learning and neuroscience. Internships at Schneider Electric, TE Connectivity and BEML.",
}

export type Certification = {
  name: string
  /** One word for the hero line, e.g. "Architect". */
  short: string
  issuer: string
  date: string
  /** What it shows, in plain words. */
  shows: string
  /** Public verification link (Credly). Leave empty until you have it: the link only renders when set. */
  verifyUrl: string
}

export const certifications: Certification[] = [
  {
    name: "Claude Certified Architect – Foundations",
    short: "Architect",
    issuer: "Anthropic",
    date: "November 2026",
    shows:
      "Anthropic's exam for architects who build production applications with Claude: Claude Code, the Agent SDK, the API and MCP.",
    verifyUrl: "https://www.credly.com/badges/2fcfdf13-ee2f-4322-a6d2-f6b85671812f/public_url",
  },
  {
    name: "Claude Certified Developer – Foundations",
    short: "Developer",
    issuer: "Anthropic",
    date: "November 2026",
    shows:
      "Anthropic's proctored exam for developers who build and ship production apps and agents on Claude: the Claude API, Claude Code, custom tools and MCP servers.",
    verifyUrl: "https://www.credly.com/badges/7bf2d066-a7bc-4115-8940-fbb500aff496/public_url",
  },
]

export const languages = [
  { name: "English", level: "Professional working" },
  { name: "Hindi", level: "Limited working" },
  { name: "Bengali", level: "Native" },
]

/** What he is looking for — asked directly, not inferred. */
export const looking = {
  roles: [
    "Senior / Staff SRE on the IC track",
    "SRE lead or manager",
    "Platform and observability specialist roles",
    "AI infrastructure and agentic platform roles",
  ],
  location: [
    "Open to remote",
    "Bengaluru or hybrid",
    "Open to international relocation",
  ],
  headline: "The OAA backend-agnostic observability platform is the work he'd point at first.",
}

export function knowledgeBase(): string {
  const head = [
    `${profile.name} — ${profile.role} at ${profile.company}, ${profile.location}.`,
    `${profile.years} years of experience. Contact: ${profile.email}. LinkedIn: ${profile.linkedin}.`,
    profile.intro,
    "",
    "WHAT HE IS LOOKING FOR",
    ...looking.roles.map((r) => `- ${r}`),
    `Location: ${looking.location.join("; ")}.`,
    looking.headline,
  ].join("\n")

  const exp = roles
    .map((r) =>
      [
        `## ${r.title}, ${r.company} (${r.period}, ${r.location})`,
        r.blurb,
        ...r.points.map((p) => `- ${p}`),
        `Stack: ${r.stack.join(", ")}`,
      ].join("\n"),
    )
    .join("\n\n")

  const proj = projects
    .map(
      (p) =>
        `## ${p.title} — ${p.org} (${p.period})\n${p.summary}\n${p.metrics
          .map((m) => `${m.value} ${m.label}`)
          .join("; ")}`,
    )
    .join("\n\n")

  const labText = lab
    .map((p) => `## ${p.name} — open-source, ${p.kicker}\n${p.summary}${p.repo ? `\nRepo: ${p.repo}` : ""}`)
    .join("\n\n")

  const skills = skillGroups
    .map((g) => `${g.label}: ${g.items.join(", ")}`)
    .join("\n")

  const certs = certifications.map((c) => `${c.name}, ${c.issuer} (${c.date}). ${c.shows}`).join("\n")
  const edu = `${education.degree}, ${education.school} (${education.period}). ${education.detail} ${education.extra}`
  const langs = languages.map((l) => `${l.name}: ${l.level}`).join("; ")

  return [
    head,
    "\nEXPERIENCE\n" + exp,
    "\nSELECTED PROJECTS\n" + proj,
    "\nOPEN-SOURCE BUILDS\n" + labText,
    "\nSKILLS\n" + skills,
    "\nCERTIFICATIONS\n" + certs,
    "\nEDUCATION\n" + edu,
    "\nLANGUAGES\n" + langs,
  ].join("\n")
}
