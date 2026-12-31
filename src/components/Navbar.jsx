import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#aboutme" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contactme" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed left-0 right-0 top-0 z-50 border-b
        border-white/10 bg-[#070b18]/80 backdrop-blur-xl"
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center
        justify-between px-6 sm:px-10 lg:px-12">

                {/* Logo */}
                <a
                    href="#home"
                    onClick={closeMenu}
                    className="text-xl font-bold tracking-tight text-white"
                >
                    Shobhan
                    <span className="text-violet-400">.</span>
                </a>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-400
                transition-colors duration-200 hover:text-violet-400"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="Shobhan Kumar Rath-Resume.pdf"
                        download
                        className="inline-flex items-center gap-2 rounded-lg
              border border-violet-400/40 bg-violet-400/10
              px-4 py-2.5 text-sm font-semibold text-violet-300
              transition hover:border-violet-400 hover:bg-violet-400/20"
                    >
                        <FaDownload size={12} />
                        Resume
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    className="rounded-lg border border-white/10 bg-white/5
            p-3 text-white transition hover:border-violet-400/50
            lg:hidden"
                >
                    {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
                </button>
            </div>

            {/* Mobile navigation */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-white/10
              bg-[#070b18]/95 lg:hidden"
                    >
                        <div className="flex flex-col gap-1 px-6 py-5">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="rounded-lg px-4 py-3 text-sm font-medium
                    text-slate-300 transition hover:bg-violet-400/10
                    hover:text-violet-300"
                                >
                                    {link.name}
                                </a>
                            ))}

                            <a
                                href="Shobhan Kumar Rath-Resume.pdf"
                                download
                                onClick={closeMenu}
                                className="mt-2 flex items-center justify-center gap-2
                  rounded-lg bg-gradient-to-r from-violet-600 to-blue-600
                  px-4 py-3 text-sm font-semibold text-white"
                            >
                                <FaDownload size={13} />
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}