import React from 'react';
import { Zap, Brain, Terminal, BarChart2, TrendingUp, Code } from 'lucide-react';
import { motion } from "framer-motion"; // Framer Motion imported

// Theme Colors (Cyan/Teal from previous conversation)
const ACCENT_CYAN = "text-cyan-400";
const BADGE_BG_TEAL = "bg-teal-600";
const BG_SECONDARY = "bg-gray-800"; // Used for cards/experience boxes
const TEXT_MUTED = "text-gray-400";

// Image URL
const LARGE_VISUAL_IMAGE_URL = "https://images.unsplash.com/photo-1763568258535-fa1066506571?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; // Large futuristic visual used for the top spot

// Data Structure for Core Skills (UPDATED for Alina Khan)
const coreSkills = [
    { icon: <Zap className="w-6 h-6" />, name: "Software Quality Assurance (SQA)", level: "Proficient" },
    { icon: <Code className="w-6 h-6" />, name: "Front-End Dev (HTML, CSS, JS, Bootstrap)", level: "Skilled" },
    { icon: <Terminal className="w-6 h-6" />, name: "Testing Tools (Selenium, JIRA, Postman)", level: "Expert" },
    { icon: <BarChart2 className="w-6 h-6" />, name: "Graphic Design (Figma, Adobe Suite)", level: "Advanced" },
    { icon: <TrendingUp className="w-6 h-6" />, name: "Agile & Version Control (Git/GitHub)", level: "Advanced" },
    { icon: <Brain className="w-6 h-6" />, name: "Basic Backend (SQL, Python)", level: "Intermediate" },
];

export default function AboutSection() {
    
    // Framer Motion Variants for Staggered Load
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section id="about" className="py-24 px-4 sm:px-8 bg-gray-900 text-gray-100 max-w-7xl mx-auto">
            
            {/* Main Title */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-5xl font-extrabold mb-12 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                About Me
            </motion.h2>

            {/* Content Grid: Summary (Left) and Skills (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
                
                {/* === Professional Summary & Approach (Left 2/3) - UPDATED TEXT === */}
                <motion.div 
                    className="lg:col-span-2 space-y-6"
                    initial="hidden"
                    whileInView="visible"
                    variants={containerVariants}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.h3 
                        className="text-3xl font-bold text-gray-200"
                        variants={itemVariants}
                    >
                        Merging <span className={ACCENT_CYAN}>Quality</span> with <span className="text-teal-400">Execution</span>
                    </motion.h3>

                    {/* Professional Summary (Detailed Content) */}
                    <motion.p className={`text-lg ${TEXT_MUTED} leading-relaxed`} variants={itemVariants}>
                        I am Alina Khan, a future-focused Software Engineer specializing in Quality Assurance, Frontend Development, and intuitive design. My expertise lies in delivering functional, highly tested, and visually engaging digital solutions with precision and adaptability.
                    </motion.p>

                    {/* Journey and Approach (Detailed Content) */}
                    <motion.p className={`text-lg ${TEXT_MUTED} leading-relaxed`} variants={itemVariants}>
                        I am proficient in modern SQA practices, including manual and automated testing (Selenium, JIRA, Postman), while also possessing the creative skills to build high-quality user interfaces using HTML, CSS, JavaScript, and Figma. My commitment to detail and robust testing ensures maintainability and reliability across the software lifecycle.
                    </motion.p>
                    
                    {/* Call to Action */}
                    <motion.p className="text-xl font-semibold pt-4 text-white" variants={itemVariants}>
                        Let's build a flawless digital experience, one tested release at a time.
                    </motion.p>
                    
                    {/* --- LARGE VISUAL ELEMENT --- */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }} 
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="mt-8 w-full rounded-xl overflow-hidden shadow-2xl shadow-cyan-900/40 border-2 border-cyan-600/50"
                    >
                        <img 
                            src={LARGE_VISUAL_IMAGE_URL} 
                            alt="Software Development and Quality Assurance Visual" 
                            className="w-full h-auto object-cover max-h-96" 
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1763568258535-fa1066506571?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3DD"; }}
                        />
                    </motion.div>

                </motion.div>
                
                {/* === Core Expertise (Skills Grid Only) (Right 1/3) === */}
                <div className="lg:col-span-1">

                    <motion.h3 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-2xl font-bold text-gray-200 mb-6 border-b border-gray-700 pb-3"
                        viewport={{ once: true }}
                    >
                        Core Expertise
                    </motion.h3>
                    <motion.div 
                        className="space-y-4"
                        initial="hidden"
                        whileInView="visible"
                        variants={containerVariants}
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        {coreSkills.map((skill, index) => (
                            <motion.div 
                                key={index} 
                                className={`flex items-center space-x-4 p-4 rounded-xl ${BG_SECONDARY} shadow-xl border border-gray-700 transition duration-300 ease-in-out hover:bg-gray-700 hover:shadow-cyan-900/50`}
                                variants={itemVariants}
                            >
                                <div className={`p-2 rounded-full ${BADGE_BG_TEAL} text-gray-900 flex-shrink-0`}>
                                    {skill.icon}
                                </div>
                                <div>
                                    <p className="text-lg font-semibold text-white">{skill.name}</p>
                                    <span className={`text-sm ${TEXT_MUTED}`}>{skill.level}</span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
            
            {/* === Professional Experience Section (Bottom) - UPDATED ROLES === */}
            <motion.h3 
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className={`text-3xl font-bold mb-6 ${ACCENT_CYAN} mt-16`} 
                viewport={{ once: true }}
            >
                Professional Experience
            </motion.h3>
            
            <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.5 }}
            >
                {/* Experience 1: SQA Internship */}
                <motion.div 
                    className={`p-6 rounded-xl shadow-2xl ${BG_SECONDARY} border border-gray-700 hover:border-cyan-600 transition duration-300`}
                    variants={itemVariants}
                >
                    <h4 className="text-xl font-semibold text-white">SQA - Internship</h4>
                    <p className={`text-lg ${ACCENT_CYAN}`}>Brown Tech Int</p>
                    <p className={`text-sm ${TEXT_MUTED} mb-3`}>Feb 2025 - Current</p>
                    <p className={TEXT_MUTED}>Performed manual and automated testing using tools such as Selenium and JIRA to identify, track, and report software defects. Collaborated with the development team to validate fixes and enhance test coverage, ensuring software met high quality standards.</p>
                </motion.div>

                {/* Experience 2: Combined QA and Frontend Internship */}
                <motion.div 
                    className={`p-6 rounded-xl shadow-2xl ${BG_SECONDARY} border border-gray-700 hover:border-teal-600 transition duration-300`}
                    variants={itemVariants}
                >
                    <h4 className="text-xl font-semibold text-white">Front End Developer & QA Intern</h4>
                    <p className={`text-lg text-teal-400`}>Transcure</p>
                    <p className={`text-sm ${TEXT_MUTED} mb-3`}>Feb 2024 - Jan 2025</p>
                    <p className={TEXT_MUTED}>Assisted in developing and maintaining responsive websites using HTML, CSS, and JavaScript, while also conducting extensive manual testing of digital content. Applied QA best practices and collaborated closely with designers and developers.</p>
                </motion.div>
            </motion.div>
        </section>
    );
}