import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { motion } from "framer-motion";

// Theme Constants
const ACCENT_CYAN = "text-cyan-400";
const BG_FOOTER = "bg-gray-900"; 
const TEXT_MUTED = "text-gray-400";

// Details extracted from CV
const CONTACT_EMAIL = "shehreyarnawaz0@gmail.com";
// CONFIRMED: LinkedIn URL updated/verified
const LINKEDIN_URL = "https://www.linkedin.com/in/shehreyar-nawaz-446657360/";
const GITHUB_URL = "https://github.com/shehreyarnawaz"; // Assuming this is the correct GitHub link

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const linkClasses = `hover:${ACCENT_CYAN} transition duration-200`;
    const iconClasses = `w-6 h-6 ${ACCENT_CYAN} hover:text-white transition duration-200`;

    // Navigation links (using hash links for single-page portfolio structure)
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.footer
            className={`py-12 px-4 sm:px-8 ${BG_FOOTER} border-t border-gray-800 text-gray-100`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
        >
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10">

                {/* --- Section 1: Logo/Name & Primary Contact --- */}
                <div className="flex flex-col items-center md:items-start space-y-4 text-center md:text-left">
                    <h4 className="text-2xl font-extrabold text-white">
                        Shehreyar <span className={ACCENT_CYAN}>Nawaz</span>
                    </h4>
                    <p className={TEXT_MUTED}>AI Engineer | MLOps Specialist</p>

                    <div className="flex items-center space-x-2 mt-2">
                        <Mail className={`w-5 h-5 ${ACCENT_CYAN}`} />
                        <a href={`mailto:${CONTACT_EMAIL}`} className={`text-sm ${linkClasses}`}>
                            {CONTACT_EMAIL}
                        </a>
                    </div>
                </div>

                {/* --- Section 2: Quick Links --- */}
                <div className="text-center md:text-left">
                    <h5 className="text-lg font-semibold text-white mb-4">Quick Links</h5>
                    <ul className="space-y-2">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={link.href} className={TEXT_MUTED + ' ' + linkClasses}>
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* --- Section 3: Social Media / Professional Links --- */}
                <div className="text-center md:text-left">
                    <h5 className="text-lg font-semibold text-white mb-4">Connect</h5>
                    <div className="flex space-x-6 justify-center md:justify-start">
                        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <Linkedin className={iconClasses} />
                        </a>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <Github className={iconClasses} />
                        </a>
                    </div>
                    
                    {/* Optional CTA/Motto */}
                    <p className={`text-sm mt-4 max-w-xs ${TEXT_MUTED}`}>
                        Let's integrate intelligence into your next business solution.
                    </p>
                </div>

            </div>

            {/* --- Bottom Bar (Copyright) --- */}
            <div className={`mt-10 pt-6 border-t border-gray-800/50 text-center text-sm ${TEXT_MUTED}`}>
                &copy; {currentYear} Shehreyar Nawaz. All rights reserved.
                <p className="mt-1 text-xs text-gray-600">
                    Designed and Developed for Professional Portfolio.
                </p>
            </div>
        </motion.footer>
    );
}