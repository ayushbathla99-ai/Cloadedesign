import { splash } from "@/lib/colors";
import type { SplashColor } from "@/lib/site";
import { H2, Label, Wrap } from "./blocks";
import { Tabs, type TabPanel } from "./Tabs";

export type Part = "pre" | "post";

// Signature sections from the Figma service designs (HubSpot, Founder-Led Growth,
// Outbound, ABM, GTM Engineering). Rendered only on those service pages.

/* ───────────────────────── HubSpot ───────────────────────── */

const revNodes = [
  { n: "01", t: "Strategy & Alignment", d: "Revenue direction", x: 250, y: 34, a: "middle" },
  { n: "02", t: "Data & Analytics", d: "Decision clarity", x: 180, y: 176, a: "end" },
  { n: "03", t: "People & Enablement", d: "Team adoption", x: 250, y: 330, a: "middle" },
  { n: "04", t: "CRM (HubSpot)", d: "System of record", x: 550, y: 34, a: "middle" },
  { n: "05", t: "Automation & Orchestration", d: "Process at scale", x: 620, y: 176, a: "start" },
  { n: "06", t: "Integrations & Ecosystem", d: "Connected tools", x: 550, y: 330, a: "middle" },
] as const;

function HubspotModel() {
  const c = splash.violet;
  return (
      <section className="bg-mist py-24 text-ink sm:py-32">
        <Wrap className="grid items-center gap-12 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-4">
            <Label color="violet">Revenue model</Label>
            <H2 title={["RevOps and RevTech in ", "one connected system."]} className="mt-5 !text-4xl sm:!text-5xl" />
            <p className="mt-6 leading-relaxed text-ink-soft">We connect the operating model and the technology layer so HubSpot becomes one reliable growth engine.</p>
          </div>
          <div data-reveal data-reveal-delay="120" className="lg:col-span-8">
            <RevInfinity />
            <ul className="mt-6 grid grid-cols-2 gap-3 md:hidden">
              {revNodes.map((nd) => (
                <li key={nd.n} className="rounded-2xl border border-line bg-white p-4">
                  <span className={`font-mono text-[11px] ${c.text}`}>{nd.n}</span>
                  <p className="mt-1 text-sm font-semibold">{nd.t}</p>
                  <p className="text-xs text-ink-soft">{nd.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
        <Wrap>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-violet/40 bg-violet/30 sm:grid-cols-4">
            {[
              ["One ecosystem", "Fully connected"],
              ["One source of truth", "Reliable data"],
              ["One customer journey", "Unified experience"],
              ["One growth engine", "Predictable results"],
            ].map(([t, d]) => (
              <div key={t} className="bg-white p-5 text-center">
                <p className={`font-semibold ${c.text}`}>{t}</p>
                <p className="mt-1 text-sm text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
  );
}

function RevInfinity() {
  return (
    <svg viewBox="-130 0 1060 370" className="h-auto w-full" role="img" aria-label="RevOps and RevTech connected as one loop">
      <defs>
        <linearGradient id="inf" x1="0" x2="1">
          <stop offset="0" stopColor="#5A48C8" />
          <stop offset="0.5" stopColor="#85CED1" />
          <stop offset="1" stopColor="#FF8A7A" />
        </linearGradient>
      </defs>
      <path
        d="M400,180 C455,95 590,80 590,180 C590,280 455,265 400,180 C345,95 210,80 210,180 C210,280 345,265 400,180 Z"
        fill="none"
        stroke="url(#inf)"
        strokeWidth="34"
        strokeLinejoin="round"
        className="draw-line"
        pathLength={1}
      />
      <path d="M400,180 C455,95 590,80 590,180 C590,280 455,265 400,180 C345,95 210,80 210,180 C210,280 345,265 400,180 Z" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="2 10" />
      <circle cx="400" cy="180" r="22" fill="#0F2A33" />
      <text x="400" y="185" textAnchor="middle" fill="#85CED1" fontSize="14" fontWeight="700">G</text>
      <text x="300" y="178" textAnchor="middle" fill="#0F2A33" fontSize="15" fontWeight="700" letterSpacing="2">REVOPS</text>
      <text x="300" y="195" textAnchor="middle" fill="#4A6670" fontSize="9.5">Operating system</text>
      <text x="500" y="178" textAnchor="middle" fill="#0F2A33" fontSize="15" fontWeight="700" letterSpacing="2">REVTECH</text>
      <text x="500" y="195" textAnchor="middle" fill="#4A6670" fontSize="9.5">Technology layer</text>
      {revNodes.map((nd) => (
        <g key={nd.n} className="max-md:hidden">
          <text x={nd.x} y={nd.y} textAnchor={nd.a} fontSize="10" fill="#5A48C8" fontFamily="monospace">
            {nd.n}
          </text>
          <text x={nd.x} y={nd.y + 15} textAnchor={nd.a} fontSize="12.5" fontWeight="700" fill="#0F2A33">
            {nd.t}
          </text>
          <text x={nd.x} y={nd.y + 29} textAnchor={nd.a} fontSize="10.5" fill="#4A6670">
            {nd.d}
          </text>
        </g>
      ))}
    </svg>
  );
}

const hubTabs: TabPanel[] = [
  {
    tab: "Audit and blueprint",
    title: "What should HubSpot become for your revenue team?",
    outcome: "A prioritised architecture map for your portal, data model, lifecycle, automations, reports and team ownership.",
    points: ["Portal health and workflow audit", "Lifecycle and pipeline model", "Properties, objects and naming rules", "Build roadmap by revenue impact"],
  },
  {
    tab: "Implementation and rebuild",
    title: "A portal that mirrors how you actually sell.",
    outcome: "Hubs configured around your motion, with views, pipelines and dashboards teams use daily.",
    points: ["Objects, pipelines and stages", "Forms, lists and lead capture", "Role-based views and workspaces", "Dashboards leadership trusts"],
  },
  {
    tab: "Migration and integration",
    title: "Every system around HubSpot, connected.",
    outcome: "Clean data in, history preserved, and billing, product and support in sync with the CRM.",
    points: ["Field and object mapping", "Dedupe and validation rules", "ERP, billing, support and ads sync", "Cutover plan and QA"],
  },
  {
    tab: "Intelligence and automation",
    title: "Workflows and AI that act on clean data.",
    outcome: "Routing, scoring, nurture and alerts that fire on the right logic, plus practical Breeze use cases with guardrails.",
    points: ["Routing and SLA automation", "Lead and account scoring", "Nurture and lifecycle workflows", "Breeze and AI use cases"],
  },
  {
    tab: "Enablement and governance",
    title: "HubSpot stays clean after launch.",
    outcome: "Every critical field, workflow, report and handoff has a named owner and a review rhythm.",
    points: ["Playbooks and training", "Admin documentation", "Change control and hygiene checks", "Dashboard review cadence"],
  },
];

const hubOs = [
  ["Data foundation", "Objects, properties, associations, hygiene rules and migration mapping."],
  ["Lifecycle logic", "Stages, scores, qualification, pipeline movement and handoff SLAs."],
  ["Automation layer", "Routing, nurture, alerts, tasks, service triggers, QA and governance."],
  ["Reporting layer", "Dashboards, attribution, funnel health, forecast, customer health and ROI."],
  ["Adoption system", "Role views, playbooks, training, documentation and operating cadence."],
  ["AI readiness", "Clean context and practical Breeze use cases with guardrails and measurement."],
];

const hubs: { k: string; hub: string; t: string; d: string; pts: string[]; dark?: boolean }[] = [
  { k: "C", hub: "CRM", t: "CRM architecture", d: "We structure the record system before building campaigns: objects, properties, lifecycle stages, associations, permissions, teams and naming rules.", pts: ["Property and object blueprint", "Lifecycle and owner model", "Portal governance rules"] },
  { k: "M", hub: "Marketing Hub", t: "Marketing ops build", d: "We turn demand into clean pipeline signals through campaign taxonomy, forms, lists, scoring, nurture paths, landing pages and attribution views.", pts: ["Lead capture and source logic", "Segmentation and nurture", "Campaign-to-pipeline reporting"] },
  { k: "S", hub: "Sales Hub", t: "Sales ops build", d: "We configure the day-to-day selling motion: routing, sequences, tasks, deal stages, forecast views, playbooks, quotes and rep workspaces.", pts: ["Speed-to-lead handoffs", "Pipeline rules and QA", "Forecast and activity dashboards"] },
  { k: "CS", hub: "Service Hub", t: "Service and CS ops", d: "We connect post-sale work to revenue with ticket pipelines, SLAs, customer health signals, feedback loops, knowledge workflows and expansion triggers.", pts: ["Support and success pipelines", "Health and renewal signals", "Service-to-growth workflows"] },
  { k: "D", hub: "Data Hub", t: "Data and integrations", d: "We migrate, clean and connect the systems around HubSpot so automation and AI have reliable context instead of duplicate or partial records.", pts: ["Migration field mapping", "Dedupe and validation rules", "ERP, billing, support and ads sync"] },
  { k: "CM", hub: "Content Hub", t: "Content conversion system", d: "We build CRM-native pages, forms, content operations, personalisation paths and reporting so website activity becomes usable revenue context.", pts: ["Landing page systems", "Content-to-contact tracking", "CMS and asset migration"] },
  { k: "R", hub: "Revenue Hub", t: "Quote-to-cash visibility", d: "We connect quotes, approvals, billing handoffs, payment signals, contract context and revenue dashboards to the same customer record.", pts: ["Quote and approval workflows", "Billing handoff visibility", "Revenue and retention reporting"], dark: true },
];

const loop = [
  ["Capture", "Forms, chat, ads, events, content and enrichment push clean context into the CRM."],
  ["Qualify", "Fit, intent, source, lifecycle and behaviour determine priority and next action."],
  ["Route", "Ownership, SLAs, tasks, notifications and meeting paths move work instantly."],
  ["Convert", "Sales views, sequences, deals, quotes and playbooks keep the buying motion consistent."],
  ["Retain", "Tickets, health scores, feedback, renewals and expansion signals protect customer value."],
  ["Learn", "Dashboards show where the system gains speed and where the next improvement belongs."],
];

export function HubspotBlocks({ part }: { part: Part }) {
  const c = splash.violet;
  if (part === "pre") return <HubspotModel />;
  return (
    <>
      {/* operating system tabs */}
      <section className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label color="violet">The HubSpot operating system</Label>
            <H2 title={["One connected build. ", "Every hub has a job."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              We architect HubSpot as a revenue system, not a set of disconnected features. Strategy, CRM, data, automation, reporting and enablement move together.
            </p>
          </div>
          <div data-reveal className="mt-14">
            <Tabs panels={hubTabs} color="violet" />
          </div>
        </Wrap>
      </section>

      {/* platform coverage */}
      <section className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="mx-auto max-w-4xl text-center">
            <Label color="violet">Platform coverage</Label>
            <H2 title={["What GrowthGennie implements ", "inside HubSpot."]} className="mt-5" />
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              HubSpot provides the platform. We design the operating layer: CRM structure, lifecycle rules, automation logic, reporting model, governance and the adoption system that make the hubs work together.
            </p>
          </div>
          <div data-reveal className="mt-14 grid gap-6 rounded-[2rem] border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="rounded-3xl bg-ink p-8 text-white">
              <p className={`font-mono text-xs uppercase tracking-[0.2em] ${c.textOnDark}`}>HubSpot Revenue OS</p>
              <p className="mt-4 text-2xl font-semibold leading-snug">One source of truth across marketing, sales, service, content, data and revenue.</p>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                The difference isn&apos;t a bigger feature checklist. It&apos;s the invisible infrastructure: how data enters, how leads move, who owns the next action and what leaders trust.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {hubOs.map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-line bg-mist p-5">
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {hubs.map((h, i) => (
              <article
                key={h.hub}
                data-reveal
                data-reveal-delay={String((i % 3) * 70)}
                className={`flex flex-col rounded-3xl border p-7 ${h.dark ? "border-ink bg-ink text-white md:col-span-2" : "border-line bg-white"}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold text-ink ${c.bg}`}>{h.k}</span>
                  <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${h.dark ? c.textOnDark : c.text}`}>{h.hub}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{h.t}</h3>
                <p className={`mt-2 flex-1 text-sm leading-relaxed ${h.dark ? "text-white/65" : "text-ink-soft"}`}>{h.d}</p>
                <ul className={`mt-6 grid gap-2 rounded-2xl p-4 text-sm ${h.dark ? "bg-white/5" : "bg-mist"}`}>
                  {h.pts.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className={h.dark ? c.textOnDark : c.text}>✦</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* revenue loop */}
      <section className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="mx-auto max-w-4xl text-center">
            <Label color="violet">Revenue loop</Label>
            <H2 title={["Every customer signal should trigger ", "the next best action."]} className="mt-5" />
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              We connect HubSpot around the motion your team runs every day: capture demand, qualify fit, route fast, convert clearly, retain proactively and learn from the data.
            </p>
          </div>
          <div data-reveal className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-line bg-mist p-7">
            <div>
              <p className={`font-mono text-xs uppercase tracking-[0.2em] ${c.text}`}>Decision engine</p>
              <p className="mt-2 text-2xl font-semibold">Signals become next actions.</p>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-white px-6 py-4 text-sm">
              <span>
                <span className="block text-ink-soft">Input</span>
                <span className={`font-semibold ${c.text}`}>Customer signal</span>
              </span>
              <span className="text-ink/30">→</span>
              <span>
                <span className="block text-ink-soft">Output</span>
                <span className={`font-semibold ${c.text}`}>Next best action</span>
              </span>
            </div>
          </div>
          <ol className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {loop.map(([t, d], i) => (
              <li key={t} data-reveal data-reveal-delay={String(i * 60)} className="relative rounded-3xl border border-line bg-white p-5">
                <div className={`mb-5 flex h-16 items-end rounded-2xl ${c.bgSoft} p-3`}>
                  <span className={`font-mono text-xs ${c.text}`}>{String(i + 1).padStart(2, "0")}</span>
                  <svg className="ml-auto" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                    <circle cx="14" cy="14" r="12" fill="none" stroke={c.ink} strokeOpacity="0.35" strokeDasharray="3 3" />
                    <circle cx="14" cy="14" r={3 + i} fill={c.hex} />
                  </svg>
                </div>
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4 grid gap-6 rounded-3xl bg-ink p-7 text-white md:grid-cols-3">
            {[
              ["Built for decisions", "Dashboards answer what changed, why it matters and where the team should focus next."],
              ["Built for AI", "Clean data and clear workflows give Breeze, agents and automation the context they need."],
              ["Built for ownership", "Every critical field, workflow, report and handoff has a named owner and review rhythm."],
            ].map(([t, d]) => (
              <div key={t} className="md:border-l md:border-white/15 md:pl-6 first:md:border-0 first:md:pl-0">
                <p className="font-semibold">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
    </>
  );
}

/* ───────────────────────── Founder-Led Growth ───────────────────────── */

const forces = [
  { k: "Clarity", t: "Strategic Clarity", s: "Know where to win", d: "Where to compete, how to position and what to prioritise, so your instinct points the whole engine in one direction.", color: "lime" },
  { k: "Execution", t: "Execution Alignment", s: "Move as one", d: "Strategy, teams, systems and operations connected into one motion, so nothing gets lost between intent and action.", color: "violet" },
  { k: "Pipeline", t: "Predictable Pipeline", s: "Build the engine", d: "A revenue engine that produces pipeline with quality and consistency instead of spiky, founder-dependent months.", color: "coral" },
  { k: "Data", t: "Data-Backed Decisions", s: "Lead from signal", d: "Visibility that drives smarter choices, so you decide on data and see exactly what to change next.", color: "aqua" },
] as const;

const deepDive = [
  { n: "01", f: "Strategic Clarity", t: "We get what's in your head onto the table.", d: "Through working sessions and a look at your real deals, we reconstruct how you actually win: the signals you act on, the objections you defuse, the sequence you instinctively follow.", pts: ["Win-pattern interviews with you and your closers", "Deal teardowns: what actually moved them", "Sharpened ICP, positioning and priorities"] },
  { n: "02", f: "Execution Alignment", t: "We turn instinct into a repeatable motion.", d: "That clarity becomes a documented revenue motion your team can follow, mapped to ICP and funnel stage, with strategy, teams, systems and operations connected into one engine.", pts: ["End-to-end motion map, stage by stage", "Teams, tools and operations aligned to it", "Your winning plays, codified to re-run"] },
  { n: "03", f: "Predictable Pipeline", t: "We build the engine that runs itself.", d: "The motion gets wired into infrastructure: CRM, automations and AI agents that handle qualification, routing and follow-up, while your judgment stays on the high-value calls.", pts: ["Agents that qualify and route in real time", "Automations that kill manual follow-up", "A pipeline engine that compounds, not spikes"] },
  { n: "04", f: "Data-Backed Decisions", t: "You lead from signal, not gut.", d: "One connected dashboard shows pipeline, velocity and revenue, and the system keeps learning. Data flows back into clarity, closing the loop.", pts: ["Live pipeline, velocity and revenue in one view", "What's working and what to change, surfaced", "Quarterly re-diagnosis as you scale"] },
];

const included = [
  ["Sharpened ICP & positioning", "Where to compete and the message that lands."],
  ["Founder GTM blueprint", "Your winning motion, documented and stage-mapped."],
  ["Configured CRM & pipeline", "Clean stages and reporting that reflect reality."],
  ["Decision dashboard", "Pipeline, velocity and revenue in one live view."],
  ["AI agents & automations", "Qualification, routing and follow-up on autopilot."],
  ["Play library", "Your repeatable plays, ready for the team to re-run."],
  ["Team enablement & handover", "Training and docs so it runs without us, or you."],
  ["90-day optimisation window", "We tune the system live as the first results land."],
];

function FounderForces() {
  return (
      <section className="bg-white py-24 text-ink sm:py-32">
        <Wrap className="grid items-center gap-14 lg:grid-cols-2">
          <div data-reveal>
            <Label color="lime">The Founder-Led Growth system</Label>
            <H2 title={["Four forces, ", "one connected engine."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Founder-led growth works when four things reinforce each other, and breaks when any one runs in isolation. We connect all four into a single system, with your insight at the centre.
            </p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {forces.map((f) => (
                <div key={f.k} className={`rounded-2xl p-5 ${splash[f.color].bgSoft}`}>
                  <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${splash[f.color].text}`}>{f.s}</p>
                  <p className="mt-2 font-semibold">{f.t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div data-reveal data-reveal-delay="120">
            <ForcesLoop />
            <p className="mx-auto mt-6 max-w-md text-center text-sm leading-relaxed text-ink-soft">
              Clarity sharpens execution, execution creates pipeline, pipeline generates data, and data sharpens clarity again: a loop that gets stronger every cycle.
            </p>
          </div>
        </Wrap>
      </section>
  );
}

function ForcesLoop() {
  const pts = [
    { x: 200, y: 50 },
    { x: 350, y: 200 },
    { x: 200, y: 350 },
    { x: 50, y: 200 },
  ];
  return (
    <svg viewBox="0 0 400 400" className="mx-auto h-auto w-full max-w-md" role="img" aria-label="Clarity, Execution, Pipeline and Data feeding each other in a loop">
      <circle cx="200" cy="200" r="150" fill="none" stroke="#CFE7E8" strokeWidth="2" />
      <circle cx="200" cy="200" r="150" fill="none" stroke="url(#fl)" strokeWidth="6" strokeLinecap="round" className="draw-line" pathLength={1} />
      <defs>
        <linearGradient id="fl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C6EB8A" />
          <stop offset="0.35" stopColor="#B8A9F5" />
          <stop offset="0.7" stopColor="#FF8A7A" />
          <stop offset="1" stopColor="#85CED1" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="74" fill="#0F2A33" />
      <text x="200" y="192" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">Founder</text>
      <text x="200" y="212" textAnchor="middle" fill="#85CED1" fontSize="15" fontWeight="700">insight</text>
      {forces.map((f, i) => (
        <g key={f.k}>
          <circle cx={pts[i].x} cy={pts[i].y} r="40" fill={splash[f.color].hex} stroke="#fff" strokeWidth="4" />
          <text x={pts[i].x} y={pts[i].y + 5} textAnchor="middle" fill="#0F2A33" fontSize="13" fontWeight="700">
            {f.k}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function FounderBlocks({ part }: { part: Part }) {
  if (part === "pre") return <FounderForces />;
  return (
    <>
      <section className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label color="lime">Inside the system</Label>
            <H2 title={["How the four forces get ", "built and connected."]} className="mt-5" />
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            {deepDive.map((d, i) => {
              const c = splash[forces[i].color];
              return (
                <article key={d.n} data-reveal data-reveal-delay={String((i % 2) * 80)} className="rounded-3xl border border-line bg-white p-8 sm:p-10">
                  <p className={`font-mono text-xs uppercase tracking-[0.2em] ${c.text}`}>
                    {d.n} · {d.f}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight">{d.t}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{d.d}</p>
                  <ul className="mt-6 grid gap-2">
                    {d.pts.map((p) => (
                      <li key={p} className="flex gap-3 text-sm">
                        <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${c.bg}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Wrap>
      </section>

      <section className="bg-white py-24 text-ink sm:py-28">
        <Wrap>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Label color="lime">What&apos;s included</Label>
              <H2 title={["Everything the engine ", "needs to run."]} className="mt-5" />
            </div>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {included.map(([t, d], i) => (
              <div key={t} data-reveal data-reveal-delay={String((i % 4) * 60)} className="rounded-2xl border border-line bg-mist p-6">
                <span className="text-lime-ink">✦</span>
                <p className="mt-3 font-semibold">{t}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>
    </>
  );
}

/* ───────────────────────── Outbound ───────────────────────── */

const deliverability = [
  ["Secondary domains", "Send from dedicated domains, never your primary."],
  ["Mailbox warm-up", "Ramped sending that builds reputation gradually."],
  ["List verification", "Bounces scrubbed before a single send."],
  ["SPF · DKIM · DMARC", "Full authentication so mailboxes trust you."],
  ["Inbox rotation", "Volume spread across mailboxes to stay safe."],
  ["Placement monitoring", "Ongoing checks so you catch drift early."],
];

const sequence = [
  { day: "Day 0", t: "Trigger & enrich", d: "A signal fires (a job change, a site visit, an account entering the list). We enrich and verify the contact through a waterfall before anything sends.", tags: ["Enrichment"] },
  { day: "Day 1–2", t: "Open the loop", d: "A LinkedIn visit and connection request warm the name, followed by a short, specific first email tied to the trigger.", tags: ["LinkedIn", "Email"] },
  { day: "Day 3–6", t: "Add value, multi-thread", d: "A second email with a relevant proof point or insight, a LinkedIn follow-up and a parallel touch to a second stakeholder.", tags: ["Email", "LinkedIn"] },
  { day: "Day 7–10", t: "Direct the ask", d: "A timed call task lands in the rep's queue with full context, paired with a concise breakup email that makes the next step easy.", tags: ["Call", "Email"] },
  { day: "On reply", t: "Book & sync", d: "Positive replies route straight to booking and into the CRM with the full thread, source and signal attached. Nothing falls through.", tags: ["Booking", "CRM sync"] },
];

const channels = [
  ["Cold email", "Personalised-at-scale sequences on dedicated, warmed infrastructure, written to earn a reply, not trip a spam filter.", ["Instantly", "Smartlead", "Deliverability suite"]],
  ["LinkedIn automation", "Profile visits, connection requests and follow-ups that look human and stay within safe daily limits, synced to your email plays.", ["HeyReach", "Expandi", "Sales Navigator"]],
  ["Calling & voice", "Triggered call tasks dropped into the rep's queue at the moment of engagement, with full context so the conversation starts warm.", ["Power dialer", "Call tasks", "Voicemail drops"]],
  ["Intent & signals", "Job changes, funding, hiring, tech installs and site visits surface accounts that are ready now, so outreach rides a trigger.", ["Clay", "Bombora", "Site signals"]],
] as const;

export function OutboundBlocks() {
  const c = splash.coral;
  return (
    <>
      <section className="bg-white py-24 text-ink sm:py-32">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-5">
            <Label color="coral">Layer 01 · The foundation</Label>
            <H2 title={["If it lands in spam, ", "nothing else matters."]} className="mt-5 !text-4xl sm:!text-5xl" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Deliverability is the constraint nobody sees until it&apos;s too late. We build sending infrastructure that protects your primary domain and keeps you in the inbox, so the rest of the engine actually gets read.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {deliverability.map(([t, d], i) => (
              <div key={t} data-reveal data-reveal-delay={String((i % 2) * 70)} className="flex gap-4 rounded-2xl border border-line bg-mist p-5">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-ink ${c.bg}`}>✓</span>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label color="coral">Layer 02 · The data → the sequence</Label>
            <H2 title={["Clean data in. ", "A coordinated sequence out."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Enrichment and verification feed a multi-touch cadence across channels: persistent without being annoying, personalised without being slow.
            </p>
          </div>
          <ol className="relative mt-14 grid gap-4 lg:grid-cols-5">
            <span className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-coral via-violet to-aqua lg:block" aria-hidden="true" />
            {sequence.map((s, i) => (
              <li key={s.day} data-reveal data-reveal-delay={String(i * 70)} className="relative">
                <span className={`relative z-10 inline-flex rounded-full px-4 py-2.5 font-mono text-xs font-semibold ${i === sequence.length - 1 ? "bg-ink text-white" : `${c.bg} text-ink`}`}>{s.day}</span>
                <div className="mt-5 rounded-3xl border border-line bg-white p-6">
                  <h3 className="text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.d}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span key={t} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${c.bgSoft} ${c.text}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <section className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label color="coral">Layer 03 · The channels</Label>
            <H2 title={["Every channel, ", "working as one motion."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              A prospect ignores an email, sees your LinkedIn touch, then picks up a well-timed call. Single-channel outbound is a coin flip. Orchestrated channels compound.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {channels.map(([t, d, tools], i) => (
              <article key={t} data-reveal data-reveal-delay={String(i * 70)} className="flex flex-col rounded-3xl border border-line bg-mist p-7">
                <p className={`font-mono text-xs ${c.text}`}>0{i + 1}</p>
                <h3 className="mt-4 text-xl font-semibold">{t}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{d}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {tools.map((x) => (
                    <span key={x} className="rounded-full border border-line bg-white px-2.5 py-1 text-[11px]">
                      {x}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>
    </>
  );
}

/* ───────────────────────── ABM ───────────────────────── */

const tiers = [
  { n: "Strategic", r: "20–50", ratio: "1:1", d: "The whales. Fully personalised campaigns, a dedicated AE, custom content and executive outreach. Sales and marketing build the play account by account." },
  { n: "Cluster", r: "50–500", ratio: "1:few", d: "The pod. Personalised by segment or industry, worked by a shared SDR pod, with intent-triggered plays for accounts that show they're warming up." },
  { n: "Programmatic", r: "500+", ratio: "1:many", d: "The waters. Account-aware automation, signal-triggered sequences and AI-assisted personalisation: the net that surfaces tomorrow's whales." },
];

const stopMeasuring = ["MQL volume", "Email opens and clicks", "Raw form-fill counts", "Cost per lead", "Activity volume", "“We think it's working”"];
const startMeasuring = [
  "Account engagement score across the committee",
  "Pipeline influenced, by tier",
  "Win rate by account tier",
  "Sales-cycle length on target accounts",
  "Deal size by buying-group completeness",
  "Speed-to-lead on named accounts",
];

export function AbmBlocks() {
  const c = splash.coral;
  return (
    <>
      <section className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label color="coral">Tier the hunt</Label>
            <H2 title={["Not every account earns ", "the same play."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              We sort your targets into three tiers and match resources to revenue potential: bespoke where it pays off, scalable where it doesn&apos;t. These ranges are the industry-standard shape of a healthy programme.
            </p>
          </div>
          <div className="mt-14 grid items-end gap-4 lg:grid-cols-3">
            {tiers.map((t, i) => (
              <article
                key={t.n}
                data-reveal
                data-reveal-delay={String(i * 80)}
                className={`rounded-3xl p-8 ${i === 0 ? "bg-ink text-white lg:pb-16" : i === 1 ? `${c.bgSoft} lg:pb-12` : "border border-line bg-mist"}`}
              >
                <div className="flex items-center justify-between">
                  <p className={`font-mono text-xs uppercase tracking-[0.2em] ${i === 0 ? c.textOnDark : c.text}`}>{t.n}</p>
                  <span className={`rounded-full px-3 py-1 font-mono text-xs ${i === 0 ? "bg-white/10" : "bg-white"}`}>{t.ratio}</span>
                </div>
                <p className="mt-8 text-6xl font-semibold tracking-tight">{t.r}</p>
                <p className={`mt-1 text-sm ${i === 0 ? "text-white/60" : "text-ink-soft"}`}>accounts</p>
                <p className={`mt-6 leading-relaxed ${i === 0 ? "text-white/75" : "text-ink-soft"}`}>{t.d}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-ink-soft">Forrester research: most B2B purchases involve three or more stakeholders, and many involve ten or more.</p>
        </Wrap>
      </section>

      <section className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label color="coral">The scorecard</Label>
            <H2 title={["ABM dies when you measure it ", "like lead gen."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              If your dashboard rewards volume, your team will chase volume and your whales will go unworked. Here&apos;s the swap we make on day one.
            </p>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            <div data-reveal className="rounded-3xl border border-dashed border-ink/20 bg-white/60 p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">Stop measuring</p>
              <p className="mt-2 text-xl font-semibold">Activity that feels like progress</p>
              <ul className="mt-6 grid gap-3">
                {stopMeasuring.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-ink-soft line-through decoration-coral/70">
                    <span className="no-underline">✕</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal data-reveal-delay="100" className="rounded-3xl bg-ink p-8 text-white">
              <p className={`font-mono text-xs uppercase tracking-[0.2em] ${c.textOnDark}`}>Start measuring</p>
              <p className="mt-2 text-xl font-semibold">Account progress that becomes revenue</p>
              <ul className="mt-6 grid gap-3">
                {startMeasuring.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-white/85">
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-ink ${c.bg}`}>✓</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Wrap>
      </section>
    </>
  );
}

/* ───────────────────────── GTM Engineering ───────────────────────── */

const gtmLayers: { t: string; d: string; tags: string[]; color: SplashColor }[] = [
  { t: "Market & ICP architecture", d: "The accounts worth pursuing, the segments that convert, the signals that matter and the buying committees you need to reach.", tags: ["ICP scoring", "Account tiers"], color: "lime" },
  { t: "Data, enrichment & signal capture", d: "Connect the sources that reveal timing and fit, then standardise how signals enter your CRM and activation tools.", tags: ["Intent data", "Enrichment"], color: "sun" },
  { t: "Routing, automation & CRM logic", d: "The rules that assign ownership, create tasks, move records, enforce SLAs and keep the pipeline clean.", tags: ["Routing rules", "Lifecycle stages"], color: "violet" },
  { t: "Outbound, content & sales plays", d: "ICP and signal logic translated into messaging, sequences, playbooks and handoff moments your team can use.", tags: ["Playbooks", "Sequences"], color: "coral" },
  { t: "Attribution, reporting & optimisation", d: "Pipeline creation, stage movement, channel performance and conversion tracked so the motion improves every cycle.", tags: ["Dashboards", "Experiments"], color: "aqua" },
];

export function GtmBlocks() {
  return (
    <section className="bg-white py-24 text-ink sm:py-32">
      <Wrap>
        <div data-reveal className="mx-auto max-w-4xl text-center">
          <Label color="lime">What GTM Engineering means</Label>
          <H2 title={["Not another plan. ", "The infrastructure that makes the plan run."]} className="mt-5" />
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Most GTM work stops at strategy. GTM Engineering connects strategy to execution with the rails your team uses every day: who to target, when to act, what to say, where to route and how to measure.
          </p>
        </div>
        <div className="mt-16 rounded-[2rem] border border-line bg-mist p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
            <span>The engineered GTM blueprint</span>
            <span>signal → action → pipeline → learning</span>
          </div>
          <ol className="grid gap-3 lg:grid-cols-5">
            {gtmLayers.map((l, i) => {
              const c = splash[l.color];
              return (
                <li key={l.t} data-reveal data-reveal-delay={String(i * 70)} className="relative flex flex-col rounded-3xl border border-line bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold text-ink ${c.bg}`}>0{i + 1}</span>
                    {i < gtmLayers.length - 1 && <span className="hidden text-ink/25 lg:block">→</span>}
                  </div>
                  <h3 className="mt-5 font-semibold leading-snug">{l.t}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{l.d}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {l.tags.map((t) => (
                      <span key={t} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${c.bgSoft} ${c.text}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Wrap>
    </section>
  );
}
