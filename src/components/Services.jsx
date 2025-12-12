import React from 'react';
import { motion } from "framer-motion";
import { Zap, Code, GitBranch, LayoutGrid } from 'lucide-react';

// Theme Constants (Keep consistent with previous files)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const TEXT_MUTED = "text-gray-400";

// Data structure for services, focused on Alina Khan's profile: SQA, Front-End, and Design
const alinaServices = [
    { 
        icon: <Zap className="w-8 h-8" />,
        title: "Software Quality Assurance (SQA)", 
        desc: "Thorough manual and automated testing (JIRA, Postman, basic Selenium) following SDLC/STLC standards to guarantee functional, accurate, and high-quality software delivery.",
        iconColor: "text-cyan-400",
        hoverBorder: "border-cyan-600/50",
    },
    { 
        icon: <Code className="w-8 h-8" />,
        title: "Responsive Front-End Development", 
        desc: "Building modern, user-friendly, and responsive websites using core technologies (HTML5, CSS3, JavaScript) and frameworks like Bootstrap for optimal user experience.", 
        iconColor: "text-teal-400",
        hoverBorder: "border-teal-600/50",
    },
    { 
        icon: <LayoutGrid className="w-8 h-8" />,
        title: "Graphic Design & UI/UX Assets", 
        desc: "Creating engaging digital visuals, illustrations, and high-fidelity UI mockups in Figma and utilizing the Adobe Creative Suite to ensure brand and aesthetic quality.", 
        iconColor: "text-indigo-400",
        hoverBorder: "border-indigo-600/50",
    },
    { 
        icon: <GitBranch className="w-8 h-8" />,
        title: "Agile Workflow & Process", 
        desc: "Implementing efficient development processes, bug tracking, adhering to Agile methodologies, and maintaining strict version control using Git and GitHub.", 
        iconColor: "text-yellow-400",
        hoverBorder: "border-yellow-600/50",
    },
];

export default function ServicesSection() {
    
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
        hidden: { opacity: 0, y: 30, scale: 0.95 }, 
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
    };

    return (
        <section id="services" className="py-16 px-4 sm:px-8 bg-gray-900 text-gray-100 max-w-7xl mx-auto">
            
            {/* Main Title - UPDATED CONTENT */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-4xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                Quality & Development Services
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-lg text-center mb-12 ${TEXT_MUTED}`}
                viewport={{ once: true }}
            >
                Expertise in delivering robust software quality assurance, modern front-end development, and high-quality digital design.
            </motion.p>

            {/* Services Grid (Using alinaServices) */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" 
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.3 }}
            >
                {alinaServices.map((service, index) => (
                    <motion.div 
                        key={index} 
                        className={`relative p-6 rounded-xl shadow-xl ${BG_SECONDARY} border border-gray-700 flex flex-col items-start space-y-3 
                                     transition duration-300 ease-in-out hover:bg-gray-700/50 hover:shadow-lg hover:${service.hoverBorder}`} 
                        variants={itemVariants}
                    >
                        {/* Icon Container (Increased size for prominence) */}
                        <div className={`p-3 bg-gray-700 rounded-lg border border-gray-600 ${service.iconColor}`}>
                            {service.icon}
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mt-2">{service.title}</h3>
                        <p className={`text-sm ${TEXT_MUTED} flex-grow`}>{service.desc}</p> 
                        
                        {/* Subtle CTA/Indicator */}
                        <a href="#contact" className={`text-xs font-semibold ${ACCENT_CYAN} flex items-center pt-2 hover:underline`}>
                            Inquire about this service →
                        </a>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}