import React from 'react';
import { Zap, Brain, Terminal, BarChart2, TrendingUp, Code } from 'lucide-react';
import { motion } from "framer-motion"; // Framer Motion imported

// Theme Colors (Cyan/Teal from previous conversation)
const ACCENT_CYAN = "text-cyan-400";
const BADGE_BG_TEAL = "bg-teal-600";
const BG_SECONDARY = "bg-gray-800"; // Used for cards/experience boxes
const TEXT_MUTED = "text-gray-400";

// Image URL
const LARGE_VISUAL_IMAGE_URL = " https://plus.unsplash.com/premium_photo-1733317429945-a3688f50430b?q=80&w=2030&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; // Large futuristic visual used for the top spot

// Data Structure for Core Skills (Integrated from previous version)
const coreSkills = [
  { icon: <Brain className="w-6 h-6" />, name: "Deep Learning / AI", level: "Expert" },
  { icon: <Terminal className="w-6 h-6" />, name: "Python / Data Science", level: "Expert" },
  { icon: <Code className="w-6 h-6" />, name: "React / Frontend", level: "Advanced" },
  { icon: <BarChart2 className="w-6 h-6" />, name: "Data Visualization", level: "Intermediate" },
  { icon: <TrendingUp className="w-6 h-6" />, name: "MLOps / Deployment", level: "Advanced" },
  { icon: <Zap className="w-6 h-6" />, name: "Scalable Cloud Solutions", level: "Expert" },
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
                
                {/* === Professional Summary & Approach (Left 2/3) === */}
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
                        Merging <span className={ACCENT_CYAN}>Intelligence</span> with <span className="text-teal-400">Experience</span>
                    </motion.h3>

                    {/* Professional Summary (Detailed Content) */}
                    <motion.p className={`text-lg ${TEXT_MUTED} leading-relaxed`} variants={itemVariants}>
                        I am Shehreyar Nawaz, a dedicated AI Engineer specializing in creating scalable, production-ready Machine Learning and Deep Learning models. My journey began with a focus on core algorithms and rapidly evolved to integrate the power of data science with practical application.
                    </motion.p>

                    {/* Journey and Approach (Detailed Content) */}
                    <motion.p className={`text-lg ${TEXT_MUTED} leading-relaxed`} variants={itemVariants}>
                        Beyond the backend, I leverage modern frontend frameworks like React to build intuitive, high-performance user experiences that effectively visualize complex data and model outputs. My approach is data-driven, prioritizing ethical AI practices and robust MLOps to ensure reliability and maintainability across all deployed systems.
                    </motion.p>
                    
                    {/* Call to Action */}
                    <motion.p className="text-xl font-semibold pt-4 text-white" variants={itemVariants}>
                        Let's build the future, one intelligent solution at a time.
                    </motion.p>
                    
                    {/* --- LARGE VISUAL ELEMENT MOVED HERE (Under Call to Action) --- */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }} 
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className="mt-8 w-full rounded-xl overflow-hidden shadow-2xl shadow-cyan-900/40 border-2 border-cyan-600/50"
                    >
                        <img 
                            src={LARGE_VISUAL_IMAGE_URL} 
                            alt="Futuristic AI Concept Visual" 
                            className="w-full h-auto object-cover max-h-96" 
                            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x384/1E293B/94A3B8?text=Future+Vision+Placeholder"; }}
                        />
                    </motion.div>
                    {/* --- END MOVE --- */}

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
            
            {/* === Experience Section (Bottom) === */}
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
                {/* Experience 1 */}
                <motion.div 
                    className={`p-6 rounded-xl shadow-2xl ${BG_SECONDARY} border border-gray-700 hover:border-cyan-600 transition duration-300`}
                    variants={itemVariants}
                >
                    <h4 className="text-xl font-semibold text-white">AI / ML Intern</h4>
                    <p className={`text-lg ${ACCENT_CYAN}`}>Rayonix Solutions</p>
                    <p className={`text-sm ${TEXT_MUTED} mb-3`}>July 2025 - September 2025</p>
                    <p className={TEXT_MUTED}>Worked on ML model development, data handling, and real-world AI solutions, focusing on efficient model scaling.</p>
                </motion.div>

                {/* Experience 2 */}
                <motion.div 
                    className={`p-6 rounded-xl shadow-2xl ${BG_SECONDARY} border border-gray-700 hover:border-teal-600 transition duration-300`}
                    variants={itemVariants}
                >
                    <h4 className="text-xl font-semibold text-white">AI / ML Intern</h4>
                    <p className={`text-lg text-teal-400`}>High Tech Software House & Training Center</p>
                    <p className={`text-sm ${TEXT_MUTED} mb-3`}>July 2025 - September 2025</p>
                    <p className={TEXT_MUTED}>Trained AI models, cleaned complex datasets, collaborated with cross-functional teams, and contributed to PSEB-recognized projects.</p>
                </motion.div>
            </motion.div>
        </section>
    );
}