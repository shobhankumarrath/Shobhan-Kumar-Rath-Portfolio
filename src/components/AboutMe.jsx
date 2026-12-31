
import { motion } from "framer-motion";
import {
    FaCode,
    FaCloud,
    FaBrain,
    FaDatabase,
} from "react-icons/fa";

const highlights = [
    {
        icon: <FaCode />,
        title: "Backend Engineering",
        description:
            "REST APIs, GraphQL, microservices, authentication, and scalable backend architecture.",
    },
    {
        icon: <FaBrain />,
        title: "AI & Generative AI",
        description:
            "LLM integrations, LangChain, LangGraph, and Retrieval-Augmented Generation pipelines.",
    },
    {
        icon: <FaCloud />,
        title: "AWS & Cloud",
        description:
            "AWS Lambda, Amazon Connect, DynamoDB, Lex, Athena, and cloud infrastructure.",
    },
    {
        icon: <FaDatabase />,
        title: "Database Engineering",
        description:
            "PostgreSQL, MySQL, MongoDB, Redis, query optimization, and data integration.",
    },
];

export default function AboutMe() {
    return (
        <section
            id="aboutme"
            className="relative bg-[#0a1020] px-6 py-24 text-white sm:px-10 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14"
                >
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                        Get to know me
                    </p>

                    <h2 className="text-4xl font-bold sm:text-5xl">
                        About <span className="text-violet-400">Me.</span>
                    </h2>

                    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
                        I am a software developer passionate about building scalable
                        backend applications, intelligent AI-powered solutions, and
                        reliable cloud integrations.
                    </p>
                </motion.div>

                {/* Main content */}
                <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">

                    {/* Professional introduction */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-9"
                    >
                        <h3 className="mb-5 text-2xl font-semibold">
                            My Journey
                        </h3>

                        <p className="leading-8 text-slate-400">
                            I am a software developer specializing in backend engineering,
                            AI-powered applications, and cloud-based solutions. My work
                            focuses on designing scalable systems and building reliable
                            services that solve complex business problems.
                        </p>

                        <p className="mt-5 leading-8 text-slate-400">
                            I have developed and maintained 35+ RESTful APIs using Node.js,
                            TypeScript, and Express.js, implemented microservices, developed
                            GraphQL integrations, and optimized PostgreSQL and MySQL
                            database queries.
                        </p>

                        <p className="mt-5 leading-8 text-slate-400">
                            My experience also includes developing AI-powered workflows
                            using LangChain and LangGraph, implementing Retrieval-Augmented
                            Generation pipelines, and integrating LLM capabilities into
                            backend applications.
                        </p>

                        <p className="mt-5 leading-8 text-slate-400">
                            I also work with AWS services, including Lambda, Amazon Connect,
                            DynamoDB, Lex, and Athena, alongside infrastructure automation
                            using Terraform.
                        </p>
                    </motion.div>

                    {/* Technical focus cards */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -6 }}
                                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-colors hover:border-violet-400/40"
                            >
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-xl text-violet-400">
                                    {item.icon}
                                </div>

                                <h3 className="mb-3 text-lg font-semibold">
                                    {item.title}
                                </h3>

                                <p className="text-sm leading-7 text-slate-400">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
