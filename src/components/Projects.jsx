
import { motion } from "framer-motion";
import {
    FaExternalLinkAlt,
    FaDatabase,
    FaRobot,
    FaShieldAlt,
    FaCodeBranch,
} from "react-icons/fa";

import dataVisualization from "../assets/dv.png";
import medicalBuddy from "../assets/mb.png";
import ecommerce from "../assets/Ecommerce.png";
import testKnowledge from "../assets/test_my_knowledge.png";

const projects = [
    {
        title: "Data Visualization",
        description:
            "A web application focused on presenting data through interactive visualizations and an intuitive interface.",
        image: dataVisualization,
        technologies: ["JavaScript", "React.js", "Data Visualization"],
        link: "https://shobhankumarrath.github.io/DataVisualization/",
    },
    {
        title: "Medical Buddy",
        description:
            "A healthcare-focused application designed to provide users with a convenient digital interface for accessing medical-related features.",
        image: medicalBuddy,
        technologies: ["React.js", "JavaScript", "Web Development"],
        link: "https://medical-buddy.netlify.app/login",
    },
    {
        title: "E-Commerce Application",
        description:
            "An e-commerce web application featuring a product-focused shopping experience and responsive user interface.",
        image: ecommerce,
        technologies: ["React.js", "JavaScript", "Web Development"],
        link: "https://shobhankumarrath.github.io/E-Commerce/",
    },
    {
        title: "Test My Knowledge",
        description:
            "An interactive knowledge-testing application designed to provide users with an engaging quiz experience.",
        image: testKnowledge,
        technologies: ["React.js", "JavaScript", "Web Development"],
        link: "https://shobhankumarrath.github.io/Test_my_knowledge_frontend/",
    },
];

const aiTechnologies = [
    "Node.js",
    "Express.js",
    "TypeScript",
    "LangChain",
    "LangGraph",
    "PostgreSQL",
    "RAG",
    "LLM Integration",
];

const aiFeatures = [
    {
        icon: <FaRobot />,
        title: "Natural Language to SQL",
        description:
            "Converts natural-language questions into SQL queries using LLMs.",
    },
    {
        icon: <FaDatabase />,
        title: "Schema-aware RAG",
        description:
            "Uses database metadata and contextual retrieval to improve SQL generation accuracy.",
    },
    {
        icon: <FaCodeBranch />,
        title: "Multi-step AI Workflows",
        description:
            "Uses LangGraph for SQL generation, validation, correction, and execution workflows.",
    },
    {
        icon: <FaShieldAlt />,
        title: "Secure Query Execution",
        description:
            "Includes SQL validation, security checks, and user approval before query execution.",
    },
];

export default function Projects() {
    return (
        <section
            id="projects"
            className="relative overflow-hidden bg-[#070b18] px-6 py-24 text-white sm:px-10 lg:px-20"
        >
            <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14"
                >
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                        Selected work
                    </p>

                    <h2 className="text-4xl font-bold sm:text-5xl">
                        My <span className="text-violet-400">Projects.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                        A collection of applications and engineering projects
                        showcasing my experience in backend development, AI,
                        and modern web technologies.
                    </p>
                </motion.div>

                {/* Featured AI project */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative mb-16 overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/40 via-slate-900 to-blue-950/30 p-6 sm:p-10"
                >
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

                    <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                        {/* Project information */}
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
                                <FaRobot />
                                Featured AI Project
                            </div>

                            <h3 className="text-3xl font-bold sm:text-4xl">
                                AI SQL <span className="text-violet-400">Agent</span>
                            </h3>

                            <p className="mt-5 leading-8 text-slate-300">
                                An AI-powered SQL assistant that transforms natural-language
                                questions into SQL queries using Large Language Models.
                                Built with schema-aware retrieval and multi-step AI workflows
                                to support controlled and context-aware database interactions.
                            </p>

                            <div className="mt-7">
                                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-violet-300">
                                    Key Capabilities
                                </h4>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    {aiFeatures.map((feature, index) => (
                                        <motion.div
                                            key={feature.title}
                                            initial={{ opacity: 0, y: 15 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: index * 0.08 }}
                                            className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                                        >
                                            <div className="mb-3 text-lg text-violet-400">
                                                {feature.icon}
                                            </div>

                                            <h5 className="text-sm font-semibold text-white">
                                                {feature.title}
                                            </h5>

                                            <p className="mt-2 text-xs leading-6 text-slate-400">
                                                {feature.description}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-7 flex flex-wrap gap-2">
                                {aiTechnologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-lg border border-violet-400/20 bg-violet-400/10 px-3 py-2 text-xs font-medium text-violet-200"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* AI project visual */}
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="rounded-2xl border border-white/10 bg-[#080d1b]/90 p-5 shadow-2xl shadow-violet-950/30 sm:p-7"
                        >
                            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                                <div className="flex items-center gap-2">
                                    <FaDatabase className="text-violet-400" />
                                    <span className="text-sm font-semibold">
                                        AI SQL Assistant
                                    </span>
                                </div>

                                <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs text-green-400">
                                    AI Workflow
                                </span>
                            </div>

                            <p className="text-xs uppercase tracking-wider text-slate-500">
                                Natural language input
                            </p>

                            <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-300">
                                &quot;Show me the total revenue for each month.&quot;
                            </div>

                            <div className="my-5 flex items-center justify-center">
                                <div className="h-8 w-px bg-gradient-to-b from-violet-400 to-blue-400" />
                            </div>

                            <div className="rounded-xl border border-violet-400/20 bg-violet-400/5 p-4">
                                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-violet-300">
                                    Generated SQL
                                </p>

                                <div className="font-mono text-xs leading-6 text-slate-300">
                                    <p>
                                        <span className="text-violet-400">SELECT</span> month,
                                    </p>
                                    <p className="pl-4">
                                        <span className="text-cyan-300">SUM</span>(revenue)
                                    </p>
                                    <p>
                                        <span className="text-violet-400">FROM</span> sales
                                    </p>
                                    <p>
                                        <span className="text-violet-400">GROUP BY</span> month;
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-400/20 bg-green-400/5 p-3">
                                <FaShieldAlt className="text-green-400" />
                                <span className="text-xs text-green-300">
                                    Validation and approval workflow
                                </span>
                            </div>

                            <p className="mt-5 text-center text-xs text-slate-500">
                                Conceptual workflow illustration
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Other projects */}
                <div>
                    <h3 className="mb-8 text-2xl font-bold">
                        More <span className="text-violet-400">Projects</span>
                    </h3>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-2">
                        {projects.map((project, index) => (
                            <motion.article
                                key={project.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -7 }}
                                className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 transition-colors hover:border-violet-400/40"
                            >
                                <div className="relative aspect-video overflow-hidden bg-slate-800">
                                    <img
                                        src={project.image}
                                        alt={`${project.title} project preview`}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                </div>

                                <div className="p-6">
                                    <div className="flex items-start justify-between gap-4">
                                        <h4 className="text-xl font-bold">
                                            {project.title}
                                        </h4>

                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={`Open ${project.title} live demo`}
                                            className="rounded-lg border border-white/10 p-3 text-slate-400 transition hover:border-violet-400/40 hover:text-violet-400"
                                        >
                                            <FaExternalLinkAlt size={15} />
                                        </a>
                                    </div>

                                    <p className="mt-4 text-sm leading-7 text-slate-400">
                                        {project.description}
                                    </p>

                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {project.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="rounded-lg border border-white/10 bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>

                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-400 transition hover:text-violet-300"
                                    >
                                        View Live Project
                                        <FaExternalLinkAlt size={12} />
                                    </a>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
