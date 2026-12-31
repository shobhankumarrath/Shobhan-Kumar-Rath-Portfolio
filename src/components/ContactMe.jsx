
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
    FaWhatsapp,
    FaEnvelope,
    FaPaperPlane,
    FaArrowRight,
} from "react-icons/fa";

const ContactMe = () => {
    const form = useRef(null);

    const [formData, setFormData] = useState({
        user_name: "",
        user_email: "",
        user_number: "",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("");
    const [isSending, setIsSending] = useState(false);

    const validateForm = () => {
        const newErrors = {};

        const nameRegex = /^[A-Za-z\s]+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const numberRegex = /^[0-9]{10}$/;

        if (!formData.user_name.trim()) {
            newErrors.user_name = "Name is required";
        } else if (!nameRegex.test(formData.user_name.trim())) {
            newErrors.user_name = "Only letters and spaces are allowed";
        }

        if (!formData.user_email.trim()) {
            newErrors.user_email = "Email is required";
        } else if (!emailRegex.test(formData.user_email.trim())) {
            newErrors.user_email = "Enter a valid email address";
        }

        if (!formData.user_number.trim()) {
            newErrors.user_number = "Mobile number is required";
        } else if (!numberRegex.test(formData.user_number.trim())) {
            newErrors.user_number = "Enter a valid 10-digit mobile number";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Please enter a message";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));

        setStatus("");
    };

    const sendEmail = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus("error");
            return;
        }

        setIsSending(true);
        setStatus("");

        try {
            await emailjs.sendForm(
                serviceId,
                templateId,
                form.current,
                publicKey
            );

            setStatus("success");

            setFormData({
                user_name: "",
                user_email: "",
                user_number: "",
                message: "",
            });

            form.current.reset();
            setErrors({});
        } catch (error) {
            console.error("Email submission failed:", error);
            setStatus("error");
        } finally {
            setIsSending(false);
        }
    };

    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

    const whatsappMessage = encodeURIComponent(
        "Hi, I'd like to know more about your website and development services."
    );

    const whatsappLink = whatsappNumber
        ? `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`
        : null;

    const inputClasses =
        "w-full rounded-xl border border-white/10 bg-[#0b1224] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition duration-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/10";

    const labelClasses =
        "mb-2 block text-sm font-medium text-slate-300";

    return (
        <section
            id="contactme"
            className="relative overflow-hidden bg-[#0a1020] px-6 py-24 text-white sm:px-10 lg:px-20"
        >
            {/* Background effects */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 text-center"
                >
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
                        Get in touch
                    </p>

                    <h2 className="text-4xl font-bold sm:text-5xl">
                        Let's <span className="text-violet-400">Connect.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                        Have a project idea, technical opportunity, or just want to
                        discuss technology? I'd love to hear from you.
                    </p>
                </motion.div>

                {/* Contact layout */}
                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

                    {/* Left information panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-violet-950/40 via-slate-900 to-blue-950/30 p-8 sm:p-10"
                    >
                        <div>
                            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-2xl text-violet-400">
                                <FaEnvelope />
                            </div>

                            <h3 className="text-2xl font-bold">
                                Let's build something
                                <span className="block text-violet-400">
                                    meaningful together.
                                </span>
                            </h3>

                            <p className="mt-5 leading-8 text-slate-400">
                                Whether it's backend engineering, AI-powered applications,
                                cloud solutions, or a new opportunity, feel free to reach out.
                            </p>
                        </div>

                        <div className="mt-12">
                            {whatsappLink ? (
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between rounded-xl border border-green-400/20 bg-green-400/5 p-4 transition hover:border-green-400/50 hover:bg-green-400/10"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10 text-xl text-green-400">
                                            <FaWhatsapp />
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                Chat on WhatsApp
                                            </p>
                                            <p className="mt-1 text-xs text-slate-400">
                                                Let's have a conversation
                                            </p>
                                        </div>
                                    </div>

                                    <FaArrowRight className="text-green-400 transition-transform group-hover:translate-x-1" />
                                </a>
                            ) : (
                                <p className="text-sm text-slate-500">
                                    WhatsApp contact is currently unavailable.
                                </p>
                            )}
                        </div>
                    </motion.div>

                    {/* Contact form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-10"
                    >
                        <h3 className="mb-2 text-2xl font-bold">
                            Send a Message
                        </h3>

                        <p className="mb-8 text-sm text-slate-400">
                            Fill in the details below and I'll get back to you.
                        </p>

                        <form
                            ref={form}
                            onSubmit={sendEmail}
                            className="flex flex-col gap-5"
                            noValidate
                        >
                            {/* Name */}
                            <div>
                                <label htmlFor="fullName" className={labelClasses}>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    id="fullName"
                                    name="user_name"
                                    value={formData.user_name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className={inputClasses}
                                    aria-invalid={!!errors.user_name}
                                />

                                {errors.user_name && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.user_name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className={labelClasses}>
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="user_email"
                                    value={formData.user_email}
                                    onChange={handleChange}
                                    placeholder="Enter your email address"
                                    className={inputClasses}
                                    aria-invalid={!!errors.user_email}
                                />

                                {errors.user_email && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.user_email}
                                    </p>
                                )}
                            </div>

                            {/* Phone */}
                            <div>
                                <label htmlFor="mNumber" className={labelClasses}>
                                    Mobile Number
                                </label>

                                <input
                                    type="tel"
                                    id="mNumber"
                                    name="user_number"
                                    value={formData.user_number}
                                    onChange={handleChange}
                                    placeholder="Enter your 10-digit number"
                                    inputMode="numeric"
                                    maxLength={10}
                                    className={inputClasses}
                                    aria-invalid={!!errors.user_number}
                                />

                                {errors.user_number && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.user_number}
                                    </p>
                                )}
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="sDesc" className={labelClasses}>
                                    Your Message
                                </label>

                                <textarea
                                    id="sDesc"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about your idea or opportunity..."
                                    rows={5}
                                    className={`${inputClasses} resize-none`}
                                    aria-invalid={!!errors.message}
                                />

                                {errors.message && (
                                    <p className="mt-2 text-xs text-red-400">
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            {/* Submission feedback */}
                            {status === "success" && (
                                <div
                                    role="status"
                                    className="rounded-xl border border-green-400/20 bg-green-400/10 p-4 text-sm text-green-300"
                                >
                                    Your message was sent successfully. Thank you for reaching out!
                                </div>
                            )}

                            {status === "error" && (
                                <div
                                    role="alert"
                                    className="rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-300"
                                >
                                    Unable to send your message. Please check the email
                                    configuration or try again later.
                                </div>
                            )}

                            {/* Submit */}
                            <motion.button
                                type="submit"
                                disabled={isSending}
                                whileHover={!isSending ? { y: -2 } : {}}
                                whileTap={!isSending ? { scale: 0.98 } : {}}
                                className="mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:shadow-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSending ? "Sending Message..." : "Send Message"}
                                {!isSending && <FaPaperPlane size={14} />}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactMe;
