import { motion } from "framer-motion";
import {
    FaCode,
    FaServer,
    FaBrain,
    FaAws,
    FaDatabase,
    FaTools,
    FaShieldAlt,
} from "react-icons/fa";

const skillCategories = [
    {
        title: "Programming Languages",
        icon: <FaCode />,
        skills: ["JavaScript", "TypeScript", "SQL"],
    },
    {
        title: "Backend Development",
        icon: <FaServer />,
        skills: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "GraphQL",
            "Microservices",
        ],
    },
    {
        title: "AI & Generative AI",
        icon: <FaBrain />,
        skills: [
            "LangChain",
            "LangGraph",
            "Retrieval-Augmented Generation (RAG)",
            "LLM Integration",
        ],
    },
    {
        title: "AWS & Cloud Services",
        icon: <FaAws />,
        skills: [
            "Amazon Connect",
            "AWS Lambda",
            "Amazon DynamoDB",
            "Amazon Athena",
            "Amazon Lex",
            "Amazon CloudWatch",
        ],
    },
    {
        title: "Databases & Caching",
        icon: <FaDatabase />,
        skills: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis",
            "Sequelize ORM",
        ],
    },
    {
        title: "Infrastructure & DevOps",
        icon: <FaTools />,
        skills: [
            "Terraform",
            "Azure DevOps",
            "Git",
            "GitHub",
            "CI/CD Pipelines",
            "SonarQube",
            "Black Duck",
        ],
    },
    {
        title: "Testing & Security",
        icon: <FaShieldAlt />,
        skills: [
            "Mocha",
            "Chai",
            "JWT Authentication",
            "Authorization",
            "Rate Limiting",
            "CORS",
            "Input Validation",
        ],
    },
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="bg-[#070b18] px-6 py-24 text-white
        sm:px-10 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14"
                >
                    <p className="mb-3 text-sm font-semibold uppercase
            tracking-[0.25em] text-violet-400">
                        My technical expertise
                    </p>

                    <h2 className="text-4xl font-bold sm:text-5xl">
                        Skills & <span className="text-violet-400">Technologies.</span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                        Technologies and tools I use to engineer backend systems,
                        develop AI-powered applications, and build cloud solutions.
                    </p>
                </motion.div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            whileHover={{ y: -6 }}
                            className="rounded-2xl border border-white/10
                bg-white/[0.03] p-6 transition-colors
                hover:border-violet-400/40 hover:bg-violet-400/[0.04]"
                        >
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center
                  justify-center rounded-xl bg-violet-500/10
                  text-lg text-violet-400">
                                    {category.icon}
                                </div>

                                <h3 className="text-lg font-semibold">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-lg border border-white/10
                      bg-slate-800/70 px-3 py-2 text-xs
                      font-medium text-slate-300 transition
                      hover:border-violet-400/40 hover:text-violet-300"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}