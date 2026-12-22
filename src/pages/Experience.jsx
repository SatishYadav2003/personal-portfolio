import React, { useId, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Mark from "../components/Mark.jsx";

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

/* Distance from a card's corner to the centre of its nail; also the point the card swings on. */
const NAIL_INSET = 18;

/* Resting tilt (deg) per note, varied a little so they look hand-pinned. */
const NOTE_TILTS = [1.6, 1.3, 1.1, 1.8, 1.4, 1, 1.7, 1.2];

/*
 * The company boards hang askew too. They're very tall on phones, so they
 * barely tilt there to keep the bottom edge on screen.
 */
const BOARD_TILT = { wide: 0.7, narrow: 0.25 };
const WIDE_SCREEN = "(min-width: 768px)";

const subscribeToWidth = (onChange) => {
  const media = window.matchMedia(WIDE_SCREEN);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const useIsWideScreen = () =>
  useSyncExternalStore(
    subscribeToWidth,
    () => window.matchMedia(WIDE_SCREEN).matches,
  );

const nailPivot = (side) =>
  side === "left"
    ? `${NAIL_INSET}px ${NAIL_INSET}px`
    : `calc(100% - ${NAIL_INSET}px) ${NAIL_INSET}px`;

/* Two quick hammer taps that drive the nail in along its own angle. */
const hammer = (dir) => ({
  hidden: { x: dir * 10, y: -12, opacity: 0 },
  shown: (delay = 0) => ({
    x: [dir * 10, 0, dir * 3.5, 0],
    y: [-12, 0, -4, 0],
    opacity: [0, 1, 1, 1],
    transition: { delay, duration: 0.5, times: [0, 0.35, 0.65, 1] },
  }),
});

/* Ring that bursts out from the nail the moment it lands. */
const impact = {
  hidden: { scale: 0.4, opacity: 0 },
  shown: (delay = 0) => ({
    scale: [0.4, 2.8],
    opacity: [0.7, 0],
    transition: { delay: delay + 0.18, duration: 0.45, ease: "easeOut" },
  }),
};

/* A steel nail driven in at an angle: the hole, the shank and the head. */
const NailArt = ({ mirrored }) => {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      className="block"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <linearGradient
          id={`${id}-shank`}
          x1="21.4"
          y1="19.8"
          x2="18.6"
          y2="22.2"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#52525b" />
          <stop offset="0.4" stopColor="#f4f4f5" />
          <stop offset="1" stopColor="#3f3f46" />
        </linearGradient>
        <radialGradient id={`${id}-head`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#d4d4d8" />
          <stop offset="0.75" stopColor="#8b8b94" />
          <stop offset="1" stopColor="#52525b" />
        </radialGradient>
      </defs>

      {/* hole punched into the card */}
      <ellipse
        cx="20.5"
        cy="21.6"
        rx="3.6"
        ry="2.2"
        transform="rotate(-40 20.5 21.6)"
        fill="#000"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="0.6"
      />
      <line
        x1="20.2"
        y1="21.2"
        x2="11"
        y2="10.2"
        stroke={`url(#${id}-shank)`}
        strokeWidth="3.4"
      />
      {/* head: a darker rim for thickness, then the face and its shine */}
      <ellipse
        cx="11"
        cy="10.2"
        rx="7.6"
        ry="4.9"
        transform="rotate(-40 11 10.2)"
        fill="#3f3f46"
      />
      <ellipse
        cx="10"
        cy="9"
        rx="7.6"
        ry="4.9"
        transform="rotate(-40 10 9)"
        fill={`url(#${id}-head)`}
      />
      <ellipse
        cx="10"
        cy="9"
        rx="4"
        ry="2.4"
        transform="rotate(-40 10 9)"
        fill="none"
        stroke="#71717a"
        strokeWidth="0.6"
      />
      <ellipse
        cx="7.9"
        cy="8.7"
        rx="2.4"
        ry="1"
        transform="rotate(-40 7.9 8.7)"
        fill="#fff"
        opacity="0.8"
      />
    </svg>
  );
};

/* Sits so the nail enters the card exactly at the point it swings on. */
const Nail = ({ side, delay, still }) => (
  <>
    {!still && (
      <motion.span
        aria-hidden="true"
        variants={impact}
        custom={delay}
        style={{ top: NAIL_INSET - 7, [side]: NAIL_INSET - 7 }}
        className="pointer-events-none absolute z-10 h-3.5 w-3.5 rounded-full border border-white/60"
      />
    )}
    <motion.span
      aria-hidden="true"
      variants={still ? undefined : hammer(side === "left" ? -1 : 1)}
      custom={delay}
      style={{ top: NAIL_INSET - 21, [side]: NAIL_INSET - 20 }}
      className="pointer-events-none absolute z-10 drop-shadow-[3px_4px_3px_rgba(0,0,0,0.75)]"
    >
      <NailArt mirrored={side === "right"} />
    </motion.span>
  </>
);

/*
 * A note hung from a single nail: left-column notes are nailed top-left and
 * sag to the right, right-column notes the other way round. It swings like a
 * pendulum when scrolled into view and straightens while hovered.
 */
const PinnedNote = ({ index, boardTilt, className, children }) => {
  const reduceMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);

  const side = index % 2 === 0 ? "left" : "right";
  const tilt =
    NOTE_TILTS[index % NOTE_TILTS.length] * (side === "left" ? 1 : -1);
  // Rotations are relative to the board the note is pinned on.
  const rest = tilt - boardTilt;
  // Stagger only the entrance, so swinging back after a hover isn't delayed.
  const delay = settled ? 0 : (index % 2) * 0.15;

  return (
    <motion.div
      initial={reduceMotion ? "shown" : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              rotate: -boardTilt,
              transition: { type: "spring", stiffness: 180, damping: 12 },
            }
      }
      onAnimationComplete={(state) => state === "shown" && setSettled(true)}
      variants={{
        hidden: { rotate: rest + tilt * 4, opacity: 0 },
        shown: {
          rotate: rest,
          opacity: 1,
          transition: {
            opacity: { delay, duration: 0.2 },
            rotate: {
              delay: settled ? 0 : delay + 0.2,
              type: "spring",
              stiffness: 60,
              damping: 4,
            },
          },
        },
      }}
      style={{ transformOrigin: nailPivot(side) }}
      className={`relative ${className}`}
    >
      <Nail side={side} delay={delay} still={reduceMotion} />
      {children}
    </motion.div>
  );
};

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

const HighlightCard = ({ item, index, boardTilt }) => (
  <PinnedNote
    index={index}
    boardTilt={boardTilt}
    className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-gradient-to-b from-[#15111f] to-[#09070f] p-4 pt-9 shadow-[0_18px_28px_-14px_rgba(0,0,0,0.95)] transition-colors duration-300 hover:border-indigo-500/60"
  >
    <h4 className="text-sm font-semibold text-white md:text-base">
      {item.title}
    </h4>
    <p className="text-[13px] leading-relaxed text-gray-400 md:text-sm">
      {item.body}
    </p>
  </PinnedNote>
);

const ExperienceCard = ({ experience, index }) => {
  const side = index % 2 === 0 ? "left" : "right";
  const isWide = useIsWideScreen();
  const boardTilt =
    BOARD_TILT[isWide ? "wide" : "narrow"] * (side === "left" ? 1 : -1);

  return (
    <ScrollerAnimation>
      <div
        className="relative"
        style={{
          transform: `rotate(${boardTilt}deg)`,
          transformOrigin: nailPivot(side),
        }}
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 shadow-[0_30px_50px_-30px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-indigo-500/40 md:p-8">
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
                <MetricTile
                  key={index}
                  value={metric.value}
                  label={metric.label}
                />
              ))}
            </div>
          </div>

          {/* highlight cards */}
          <div className="relative mt-8 grid grid-cols-1 gap-6 px-1 md:grid-cols-2 md:gap-x-6 md:gap-y-7">
            {experience.highlights.map((item, i) => (
              <HighlightCard
                key={i}
                item={item}
                index={i}
                boardTilt={boardTilt}
              />
            ))}
          </div>

          {/* tech stack */}
          <div className="relative mt-8 flex flex-wrap gap-2">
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
          <ExperienceCard key={index} experience={experience} index={index} />
        ))}
      </div>
    </div>
  );
}

export default Experience;
