import React from "react";
import { motion } from "framer-motion";

const experienceData = [
  {
    company: "Kodo Technologies",
    role: "Software Engineer Intern — Agentic AI Team",
    location: "Mumbai, India",
    period: "Jul 2026 – Oct 2026",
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
    points: [
      "Shipped features for a production LLM treasury agent (Python, FastAPI, LangGraph, Claude) on web and WhatsApp.",
      "Launched the email channel for proactive nudges alongside WhatsApp (Celery on RabbitMQ), redesigning PostgreSQL tables to per-channel delivery rows so each channel retries independently; added per-company nudge thresholds.",
      "Rebuilt the agent's orders tool on the read replica, scoped to the caller, surfacing 38% of orders previously hidden from the agent and fixing pending-approval counts overstated 4x+.",
      "Delivered chat-based order actions (withdraw, approve, reject) on web and WhatsApp behind a two-step, state-backed confirmation gate keyed by action and order, so one confirmation can never authorize a different action.",
      "Added agent tools that read the replica directly for fund details across 7,600+ schemes, bank FD rates and transaction history, and exposed 3 paginated REST APIs that serve bank-statement data to the web app.",
      "Fixed wrong figures in financial advice: excluded stale bank balances from spendable cash, capped reminder delivery to a 15-minute window after outages, and brought the agent's fund returns to full parity with the app.",
      "Cut a transaction-history reply from 76s to 5s and prompt tokens 4x by removing redundant tool calls, verified with LLM evals.",
      "Debugged production nudge-delivery failures on WhatsApp and email, tracing Kibana logs and DB records to root causes.",
    ],
  },
  {
    company: "BrowserStack",
    role: "SDE Intern — AI Labs Team",
    location: "Mumbai, India",
    period: "Jan 2026 – Jul 2026",
    technologies: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "ClickHouse",
      "AWS CloudWatch",
    ],
    points: [
      "Engineered a granular Rerun feature enabling re-execution of specific items, evaluators, or item-evaluator pairs within experiments, eliminating full-experiment reruns and reducing user API token costs by up to 80%.",
      "Designed and shipped Session-Level Aggregation, grouping any number of traces under a single session ID into one session-wide view, delivering observability and metrics previously inaccessible at the trace level.",
      "Worked full-stack across the AI evaluation and observability platform using TypeScript, Next.js, PostgreSQL, and ClickHouse, building APIs, UI components, and data pipelines end-to-end.",
      "Resolved multiple production bugs, including a dataset re-import failure that blocked customers from running evaluators, traced via AWS CloudWatch to a soft-delete vs unique-key conflict and fixed by restoring deleted rows.",
    ],
  },
];

const ScrollerAnimation = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.2 }}
    >
      {children}
    </motion.div>
  );
};

const ExperienceCard = ({ experience }) => {
  return (
    <ScrollerAnimation>
      <div className="relative flex flex-col gap-5 rounded-2xl border border-gray-800 bg-black/40 p-6 transition-all duration-300 hover:border-indigo-500/60 md:p-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <div className="text-2xl font-bold">{experience.company}</div>
            <div className="bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text text-lg">
              {experience.role}
            </div>
            <div className="text-sm text-gray-400">{experience.location}</div>
          </div>
          <span className="w-fit rounded-lg bg-black px-3 py-1 text-sm text-gray-300">
            {experience.period}
          </span>
        </div>

        <ul className="flex list-disc flex-col gap-3 pl-5 text-gray-400">
          {experience.points.map((point, index) => (
            <li key={index} className="text-pretty">
              {point}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          {experience.technologies.map((tech, index) => (
            <span key={index} className="rounded-lg bg-black p-3 text-sm">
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
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl font-light text-white md:text-6xl"
      >
        Experience
      </motion.h1>

      <div className="flex w-full max-w-[1000px] flex-col gap-12 text-white">
        {experienceData.map((experience, index) => (
          <ExperienceCard key={index} experience={experience} />
        ))}
      </div>
    </div>
  );
}

export default Experience;
