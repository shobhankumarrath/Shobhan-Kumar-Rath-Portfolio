
import { motion } from "framer-motion";
import {
    FaServer,
    FaBrain,
    FaCloud,
    FaCalendarAlt,
} from "react-icons/fa";

const experience = [
    {
        title: "Backend Engineering",
        icon: <FaServer />,
        color: "violet",
        description:
            "Developing scalable backend services, APIs, and microservice-based applications.",
        responsibilities: [
            "Developed and maintained 35+ RESTful APIs using Node.js, TypeScript, and Express.js.",
            "Implemented microservices within existing backend architectures to improve scalability and application reliability.",
            "Developed and maintained GraphQL APIs for backend application integrations.",
            "Optimized PostgreSQL and MySQL queries, indexing strategies, and database access patterns.",
            "Implemented secure authentication and authorization using JWT, input validation, and rate limiting.",
            "Performed unit and integration testing using Mocha and Chai.",
        ],
        technologies: [
            "Node.js",
            "TypeScript",
            "Express.js",
            "REST APIs",
            "GraphQL",
            "PostgreSQL",
            "MySQL",
            "JWT",
            "Mocha",
            "Chai",
        ],
    },
    {
        title: "AI & Generative AI",
        icon: <FaBrain />,
        color: "blue",
        description:
            "Building intelligent backend workflows and integrating LLM capabilities into applications.",
        responsibilities: [
            "Developed AI-powered backend workflows using LangChain and LangGraph for multi-step business processes.",
            "Implemented Retrieval-Augmented Generation (RAG) pipelines to improve contextual relevance in LLM-generated responses.",
            "Integrated Large Language Model capabilities into backend applications for intelligent data processing and automation.",
            "Worked with multi-step AI workflows to coordinate processing and application logic.",
        ],
        technologies: [
            "LangChain",
            "LangGraph",
            "RAG",
            "LLM Integration",
            "Node.js",
            "TypeScript",
        ],
    },
    {
        title: "AWS, Amazon Connect & Infrastructure",
        icon: <FaCloud />,
        color: "cyan",
        description:
            "Working with AWS services, contact center workflows, cloud integrations, and infrastructure automation.",
        responsibilities: [
            "Worked on Amazon Connect configuration and management, including queues, Quick Connects, contact flows, whisper flows, routing profiles, user management, and contact search.",
            "Developed AWS Lambda functions using Node.js and TypeScript to integrate backend logic with Amazon Connect workflows.",
            "Implemented dialed-number mapping and dynamic contact routing through Lambda-based backend logic.",
            "Integrated AWS Lambda with Amazon DynamoDB for data retrieval and processing.",
            "Worked with Amazon Lex bots for conversational interactions and Amazon Connect integrations.",
            "Used Amazon Athena to query and analyze AWS data.",
            "Used Amazon CloudWatch Logs to monitor Lambda executions and troubleshoot workflows.",
            "Worked with Terraform configuration files to manage and update AWS infrastructure.",
        ],
        technologies: [
            "Amazon Connect",
            "AWS Lambda",
            "Amazon DynamoDB",
            "Amazon Lex",
            "Amazon Athena",
            "Amazon CloudWatch",
            "Terraform",
        ],
    },
];

export default function Experience() {
    return (
        <section
            id="experience"
            className="relative overflow-hidden bg-[#0a1020] px-6 py-24 text-white sm:px-10 lg:px-20"
        >
            <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                        Professional background
                    </p>

                    <h2 className="text-4xl font-bold sm:text-5xl">
                        Work <span className="text-violet-400">Experience.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                        My professional journey across backend engineering,
                        Generative AI, and AWS cloud technologies.
                    </p>

                    <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-violet-400/20 bg-violet-400/5 px-4 py-3">
                        <FaCalendarAlt className="text-violet-400" />
                        <span className="text-sm font-medium text-slate-300">
                            October 2022 – Present
                        </span>
                    </div>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    <div className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-500 opacity-40 sm:left-7" />

                    <div className="space-y-10">
                        {experience.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                className="relative pl-14 sm:pl-20"
                            >
                                {/* Timeline icon */}
                                <div className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-[#111a30] text-lg text-violet-400 sm:left-2 sm:h-12 sm:w-12">
                                    {item.icon}
                                </div>

                                {/* Content card */}
                                <motion.div
                                    whileHover={{ y: -4 }}
                                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-violet-400/40 sm:p-8"
                                >
                                    <h3 className="text-xl font-bold sm:text-2xl">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 leading-7 text-slate-400">
                                        {item.description}
                                    </p>

                                    <div className="my-6 h-px bg-white/10" />

                                    <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-violet-300">
                                        Key Responsibilities
                                    </h4>

                                    <ul className="space-y-3">
                                        {item.responsibilities.map((responsibility, i) => (
                                            <li
                                                key={i}
                                                className="flex gap-3 text-sm leading-7 text-slate-400"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                                                <span>{responsibility}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="my-6 h-px bg-white/10" />

                                    <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-violet-300">
                                        Technologies
                                    </h4>

                                    <div className="flex flex-wrap gap-2">
                                        {item.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="rounded-lg border border-white/10 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-400/40 hover:text-violet-300"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
