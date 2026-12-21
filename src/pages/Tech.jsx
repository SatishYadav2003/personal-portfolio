import React from "react";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiC,
  SiKotlin,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJetpackcompose,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiCelery,
  SiRabbitmq,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiClickhouse,
  SiRedis,
  SiFirebase,
  SiOpenai,
  SiClaude,
  SiLangchain,
  SiDocker,
  SiGit,
  SiGithub,
  SiAmazonwebservices,
  SiKibana,
  SiSelenium,
  SiPuppeteer,
  SiAndroid,
} from "react-icons/si";

// Simple Icons has no Java logo, so Java comes from BoxIcons.
import { BiLogoJava } from "react-icons/bi";

import { motion } from "framer-motion";

const techGroups = [
  {
    title: "Languages",
    items: [
      { name: "C++", Icon: SiCplusplus, color: "text-blue-500" },
      { name: "C", Icon: SiC, color: "text-blue-300" },
      { name: "Python", Icon: SiPython, color: "text-sky-600" },
      { name: "JavaScript", Icon: SiJavascript, color: "text-yellow-400" },
      { name: "TypeScript", Icon: SiTypescript, color: "text-sky-500" },
      { name: "Java", Icon: BiLogoJava, color: "text-orange-500" },
      { name: "Kotlin", Icon: SiKotlin, color: "text-violet-500" },
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      { name: "React", Icon: SiReact, color: "text-sky-400" },
      { name: "Next.js", Icon: SiNextdotjs, color: "text-white" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "text-cyan-400" },
      {
        name: "Jetpack Compose",
        Icon: SiJetpackcompose,
        color: "text-blue-400",
      },
      { name: "Android", Icon: SiAndroid, color: "text-green-400" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "text-green-500" },
      { name: "Express", Icon: SiExpress, color: "text-white" },
      { name: "FastAPI", Icon: SiFastapi, color: "text-teal-500" },
      { name: "Celery", Icon: SiCelery, color: "text-green-600" },
      { name: "RabbitMQ", Icon: SiRabbitmq, color: "text-orange-500" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql, color: "text-blue-700" },
      { name: "MySQL", Icon: SiMysql, color: "text-blue-500" },
      { name: "MongoDB", Icon: SiMongodb, color: "text-green-400" },
      { name: "ClickHouse", Icon: SiClickhouse, color: "text-yellow-400" },
      { name: "Redis", Icon: SiRedis, color: "text-red-500" },
      { name: "Firebase", Icon: SiFirebase, color: "text-amber-400" },
    ],
  },
  {
    title: "AI / LLM",
    items: [
      { name: "OpenAI", Icon: SiOpenai, color: "text-emerald-300" },
      { name: "Claude", Icon: SiClaude, color: "text-orange-400" },
      // LangGraph has no icon of its own, so it shares the LangChain mark.
      {
        name: "LangChain / LangGraph",
        Icon: SiLangchain,
        color: "text-emerald-400",
      },
    ],
  },
  {
    title: "Tools & Cloud",
    items: [
      { name: "Git", Icon: SiGit, color: "text-orange-500" },
      { name: "GitHub", Icon: SiGithub, color: "text-white" },
      { name: "Docker", Icon: SiDocker, color: "text-blue-500" },
      { name: "AWS (CloudWatch)", Icon: SiAmazonwebservices, color: "text-amber-500" },
      { name: "Kibana", Icon: SiKibana, color: "text-pink-400" },
      { name: "Selenium", Icon: SiSelenium, color: "text-green-500" },
      { name: "Puppeteer", Icon: SiPuppeteer, color: "text-emerald-400" },
    ],
  },
];

const iconClasses =
  "cursor-pointer text-[56px] transition-all duration-300 group-hover:-translate-y-2 group-hover:rotate-[360deg] sm:text-[64px] md:text-[76px]";

const TechnologyGroup = ({ group, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: 0.1 + index * 0.05 }}
      className="flex w-full flex-col items-center gap-6"
    >
      <h3 className="text-sm font-medium uppercase tracking-[0.25em] text-gray-500 md:text-base">
        {group.title}
      </h3>

      <div className="flex flex-wrap items-start justify-center gap-x-8 gap-y-6 md:gap-x-12">
        {group.items.map(({ name, Icon, color }) => (
          <div
            key={name}
            className="group flex w-[88px] flex-col items-center md:w-[104px]"
            title={name}
          >
            <Icon className={`${iconClasses} ${color}`} />
            <span className="mt-2 text-center text-[11px] leading-tight text-gray-400 opacity-70 transition-all duration-300 group-hover:opacity-100 md:text-xs">
              {name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

function Tech() {
  const technologyVarient = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div
      id="tech"
      className="flex min-h-screen w-full flex-col items-center justify-center gap-16 px-4 py-32 md:gap-24 md:px-14 md:py-24"
    >
      <motion.h1
        variants={technologyVarient}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-4xl font-light text-white md:text-6xl"
      >
        Technologies
      </motion.h1>

      <div className="flex w-full max-w-[1000px] flex-col gap-12 md:gap-16">
        {techGroups.map((group, index) => (
          <TechnologyGroup key={group.title} group={group} index={index} />
        ))}
      </div>
    </div>
  );
}

export default Tech;
