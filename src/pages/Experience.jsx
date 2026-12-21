import React from "react";
import { motion } from "framer-motion";

/* White marker-style highlight used to pull the eye to the key wins. */
const Mark = ({ children }) => (
  <mark className="rounded-[3px] bg-white px-1 py-[1px] font-medium text-black">
    {children}
  </mark>
);

const experienceData = [
  {
    company: "Kodo Technologies",
    role: "Software Engineer Intern — Agentic AI Team",
    location: "Mumbai, India",
    period: "Jul 2026 – Oct 2026",
    metrics: [
      { value: "76s → 5s", label: "Transaction-history reply time" },
      { value: "38%", label: "More orders surfaced to the agent" },
      { value: "4x", label: "Fewer prompt tokens" },
      { value: "7,600+", label: "Mutual fund schemes read live" },
    ],
    highlights: [
      {
        title: "Production LLM Treasury Agent",
        body: <>Shipped features for a live agent handling real money across web and WhatsApp, built on Python, FastAPI, LangGraph and Claude.</>,
      },
      {
        title: "Launched the Email Channel",
        body: <>Added email nudges next to WhatsApp with Celery on RabbitMQ, and redesigned PostgreSQL delivery rows per channel so <Mark>each channel retries on its own</Mark> — plus per-company nudge thresholds.</>,
      },
      {
        title: "Rebuilt the Orders Tool",
        body: <>Reworked the agent&apos;s orders tool against the read replica and scoped it to the caller — surfacing <Mark>38% of orders</Mark> the agent could never see and fixing pending-approval counts overstated <Mark>4x+</Mark>.</>,
      },
      {
        title: "Chat-Based Order Actions",
        body: <>Delivered withdraw, approve and reject actions on web and WhatsApp behind a <Mark>two-step, state-backed</Mark> confirmation gate keyed by action and order, so one confirmation can never authorize a different action.</>,
      },
      {
        title: "Agent Data Tools + REST APIs",
        body: <>Built tools that read the replica for fund details across <Mark>7,600+ schemes</Mark>, bank FD rates and transaction history, and exposed 3 paginated REST APIs serving bank-statement data to the web app.</>,
      },
      {
        title: "Fixed Wrong Financial Advice",
        body: <>Excluded stale bank balances from spendable cash, capped reminder delivery to a <Mark>15-minute window</Mark> after outages, and brought the agent&apos;s fund returns to full parity with the app.</>,
      },
      {
        title: "Latency & Token Wins",
        body: <>Cut a transaction-history reply from <Mark>76s to 5s</Mark> and prompt tokens by <Mark>4x</Mark> by removing redundant tool calls — verified with LLM evals.</>,
      },
      {
        title: "Production Debugging",
        body: <>Root-caused nudge-delivery failures on WhatsApp and email by tracing Kibana logs and database records down to the actual cause.</>,
      },
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Claude",
      "Celery",
      "RabbitMQ",
      "PostgreSQL",
      "Kibana",
    ],
  },
  {
    company: "BrowserStack",
    role: "SDE Intern — AI Labs Team",
    location: "Mumbai, India",
    period: "Jan 2026 – Jul 2026",
    metrics: [
      { value: "80%", label: "Lower user API token cost" },
      { value: "1 view", label: "Session-wide trace aggregation" },
      { value: "0", label: "Full-experiment reruns needed" },
    ],
    highlights: [
      {
        title: "Granular Rerun",
        body: <>Engineered re-execution of specific items, evaluators or item-evaluator pairs inside experiments instead of full reruns, cutting user API token costs by up to <Mark>80%</Mark>.</>,
      },
      {
        title: "Session-Level Aggregation",
        body: <>Designed and shipped grouping of any number of traces under a single session ID into one session-wide view, delivering observability and metrics that were <Mark>previously impossible</Mark> at trace level.</>,
      },
      {
        title: "Full-Stack Ownership",
        body: <>Worked end-to-end across the AI evaluation and observability platform with TypeScript, Next.js, PostgreSQL and ClickHouse — building APIs, UI components and data pipelines.</>,
      },
      {
        title: "Production Bug Fixes",
        body: <>Traced a dataset re-import failure blocking customers from running evaluators via AWS CloudWatch to a <Mark>soft-delete vs unique-key</Mark> conflict, and fixed it by restoring the deleted rows.</>,
      },
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "ClickHouse",
      "AWS CloudWatch",
    ],
  },
];

const ScrollerAnimation = ({ children, delay = 0.2 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1, delay }}
    >
      {children}
    </motion.div>
  );
};

const MetricTile = ({ value, label }) => (
  <div className="flex flex-col items-start gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-3">
    <span className="rounded-[4px] bg-white px-1.5 py-0.5 text-sm font-bold text-black md:text-base">
      {value}
    </span>
    <span className="text-[11px] leading-tight text-gray-400 md:text-xs">
      {label}
    </span>
  </div>
);

const HighlightCard = ({ item }) => (
  <div className="flex flex-col gap-1.5 rounded-xl border border-white/[0.06] bg-black/30 p-4 transition-all duration-300 hover:border-indigo-500/40 hover:bg-black/50">
    <h4 className="text-sm font-semibold text-white md:text-base">
      {item.title}
    </h4>
    <p className="text-[13px] leading-relaxed text-gray-400 md:text-sm">
      {item.body}
    </p>
  </div>
);

const ExperienceCard = ({ experience }) => {
  return (
    <ScrollerAnimation>
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm transition-all duration-300 hover:border-indigo-500/40 md:p-8">
        {/* soft glow accent */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />

        {/* header */}
        <div className="relative flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-bold text-white md:text-2xl">
              {experience.company}
            </h3>
            <p className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-sm text-transparent md:text-lg">
              {experience.role}
            </p>
            <p className="text-xs text-gray-400 md:text-sm">
              {experience.location}
            </p>
          </div>

          <span className="w-fit whitespace-nowrap rounded-lg border border-white/10 bg-black px-3 py-1 text-xs text-gray-300 md:text-sm">
            {experience.period}
          </span>
        </div>

        {/* impact metrics */}
        <div className="relative mt-6">
          <h4 className="mb-3 text-[10px] font-medium uppercase tracking-[0.25em] text-gray-500 md:text-xs">
            Impact
          </h4>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
            {experience.metrics.map((metric, index) => (
              <MetricTile key={index} value={metric.value} label={metric.label} />
            ))}
          </div>
        </div>

        {/* highlight cards */}
        <div className="relative mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {experience.highlights.map((item, index) => (
            <HighlightCard key={index} item={item} />
          ))}
        </div>

        {/* tech stack */}
        <div className="relative mt-6 flex flex-wrap gap-2">
          {experience.technologies.map((tech, index) => (
            <span
              key={index}
              className="rounded-lg border border-white/10 bg-black px-2.5 py-1.5 text-[11px] text-gray-300 md:px-3 md:text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </ScrollerAnimation>
  );
};

function Experience() {
  const headingVarient = {
    hidden: {
      opacity: 0,
      y: 100,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div
      id="experience"
      className="flex min-h-screen flex-col items-center justify-center gap-16 px-4 py-32 md:px-14 md:py-24"
    >
      <motion.h1
        variants={headingVarient}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl font-light text-white md:text-6xl"
      >
        Experience
      </motion.h1>

      <div className="flex w-full max-w-[1000px] flex-col gap-10 text-white md:gap-14">
        {experienceData.map((experience, index) => (
          <ExperienceCard key={index} experience={experience} />
        ))}
      </div>
    </div>
  );
}

export default Experience;
