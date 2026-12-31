import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaArrowRight, FaGithub } from "react-icons/fa";

const roles = [
    "Backend Engineer",
    "Node.js & TypeScript Developer",
    "AI & Generative AI Engineer",
    "AWS Cloud Developer",
];

const skills = [
    "Node.js",
    "TypeScript",
    "LangGraph",
    "LangChain",
    "AWS",
    "PostgreSQL",
];

export default function BrandingBar() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden
      bg-[#070b18] px-6 pb-20 pt-32 text-white sm:px-10 lg:px-20"
        >
            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-40 top-20 h-96 w-96 rounded-full
          bg-violet-600/20 blur-[120px]" />
                <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full
          bg-blue-600/20 blur-[120px]" />
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                    }}
                />
            </div>

            <div className="relative z-10 mx-auto grid w-full max-w-7xl
        items-center gap-16 lg:grid-cols-2">

                {/* Introduction */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full
            border border-violet-400/30 bg-violet-400/10 px-4 py-2
            text-sm text-violet-200">
                        <span className="h-2 w-2 rounded-full bg-violet-400" />
                        Backend Engineering · AI · AWS Cloud
                    </div>

                    <p className="mb-3 text-lg font-medium text-slate-400">
                        Hello, I'm
                    </p>

                    <h1 className="text-5xl font-bold leading-tight tracking-tight
            sm:text-6xl lg:text-7xl">
                        Shobhan Kumar
                        <span className="block bg-gradient-to-r from-violet-400
              via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                            Rath.
                        </span>
                    </h1>

                    <div className="mt-6 min-h-9 text-xl font-semibold sm:text-2xl">
                        <span className="text-slate-300">I'm a </span>
                        <span className="text-violet-400">
                            <Typewriter
                                words={roles}
                                loop={0}
                                cursor
                                cursorStyle="|"
                                typeSpeed={65}
                                deleteSpeed={35}
                                delaySpeed={1400}
                            />
                        </span>
                    </div>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-400
            sm:text-lg">
                        Packaged App Developer Analyst at Accenture, building scalable
                        backend systems, AI-powered workflows, and cloud integrations.
                        I work with Node.js, TypeScript, LangChain, LangGraph, and AWS
                        to solve complex engineering problems.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#projects"
                            className="group inline-flex items-center gap-3 rounded-xl
                bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5
                font-semibold shadow-lg shadow-violet-900/30
                transition hover:-translate-y-1 hover:shadow-violet-500/30"
                        >
                            View My Work
                            <FaArrowRight className="transition-transform
                group-hover:translate-x-1" />
                        </a>

                        <a
                            href="#contactme"
                            className="rounded-xl border border-white/15 bg-white/5
                px-6 py-3.5 font-semibold text-slate-200
                transition hover:-translate-y-1 hover:border-violet-400/50
                hover:bg-violet-400/10"
                        >
                            Contact Me
                        </a>
                    </div>

                    <a
                        href="https://github.com/shobhankumarrath"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-8 inline-flex items-center gap-2 text-sm
              text-slate-400 transition hover:text-white"
                    >
                        <FaGithub size={18} />
                        Find me on GitHub
                    </a>
                </motion.div>

                {/* Developer code visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative mx-auto flex w-full max-w-lg items-center
            justify-center"
                >
                    <motion.div
                        animate={{ y: [0, -12, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="relative w-full rounded-2xl border border-white/10
              bg-slate-900/80 p-5 shadow-2xl shadow-violet-950/50
              backdrop-blur-xl sm:p-8"
                    >
                        <div className="mb-7 flex items-center gap-2 border-b
              border-white/10 pb-4">
                            <span className="h-3 w-3 rounded-full bg-red-400" />
                            <span className="h-3 w-3 rounded-full bg-yellow-400" />
                            <span className="h-3 w-3 rounded-full bg-green-400" />
                            <span className="ml-3 text-xs text-slate-500">
                                developer.ts
                            </span>
                        </div>

                        <div className="space-y-3 font-mono text-sm leading-7 sm:text-base">
                            <p>
                                <span className="text-violet-400">const</span>{" "}
                                <span className="text-blue-300">developer</span> = {"{"}
                            </p>

                            <p className="pl-5">
                                <span className="text-cyan-300">name</span>:{" "}
                                <span className="text-green-300">
                                    &quot;Shobhan Rath&quot;
                                </span>,
                            </p>

                            <p className="pl-5">
                                <span className="text-cyan-300">role</span>:{" "}
                                <span className="text-green-300">
                                    &quot;Backend Engineer&quot;
                                </span>,
                            </p>

                            <p className="pl-5">
                                <span className="text-cyan-300">stack</span>: [
                            </p>

                            <p className="pl-10 text-green-300">
                                &quot;Node.js&quot;, &quot;TypeScript&quot;,
                            </p>

                            <p className="pl-10 text-green-300">
                                &quot;LangGraph&quot;, &quot;AWS&quot;,
                            </p>

                            <p className="pl-10 text-green-300">
                                &quot;PostgreSQL&quot;
                            </p>

                            <p className="pl-5">],</p>

                            <p className="pl-5">
                                <span className="text-cyan-300">passion</span>:{" "}
                                <span className="text-green-300">
                                    &quot;Building intelligent systems&quot;
                                </span>
                            </p>

                            <p>{"};"}</p>

                            <p className="pt-3 text-violet-400">
                                {"// Engineering scalable solutions."}
                            </p>
                        </div>

                        <div className="mt-7 flex flex-wrap gap-2">
                            {skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-lg border border-violet-400/20
                    bg-violet-400/10 px-3 py-1.5 text-xs text-violet-200"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <div className="absolute -right-4 -top-8 -z-10 h-32 w-32
            rounded-full border border-violet-400/20" />
                    <div className="absolute -bottom-8 -left-8 -z-10 h-40 w-40
            rounded-full border border-blue-400/20" />
                </motion.div>
            </div>
        </section>
    );
}