import React from 'react';
import { motion } from "framer-motion";
import { Brain, Cloud, GitBranch, LayoutGrid } from 'lucide-react';

// Theme Constants (Keep consistent with AboutSection.jsx)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const TEXT_MUTED = "text-gray-400";

// Data structure for services, focused on the AI Engineer profile
const advancedServices = [
    { 
        icon: <Brain className="w-6 h-6 text-cyan-400" />,
        title: "Deep Learning & Model Dev", // Shortened title
        desc: "Building highly accurate, scalable NLP, Computer Vision, and Time Series models, tailored for complex business challenges." 
    },
    { 
        icon: <GitBranch className="w-6 h-6 text-teal-400" />,
        title: "MLOps & Production Deployment", 
        desc: "Designing automated CI/CD pipelines (Docker, Kubernetes) for seamless model training, versioning, serving, and monitoring." // Shortened desc
    },
    { 
        icon: <LayoutGrid className="w-6 h-6 text-indigo-400" />,
        title: "Interactive Dashboards (React)", // Shortened title
        desc: "Developing high-performance, intuitive React dashboards to visualize complex model predictions, performance, and actionable data insights." 
    },
    { 
        icon: <Cloud className="w-6 h-6 text-yellow-400" />,
        title: "Scalable Cloud Integration", 
        desc: "Deploying and managing AI infrastructure on major cloud platforms (GCP, AWS) ensuring cost-efficiency, security, and elasticity." // Shortened desc
    },
];

export default function ServicesSection() {
    
    // Framer Motion Variants for Staggered Load
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1, // Slightly faster stagger
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 }, // Reduced movement
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
    };

    return (
        <section id="services" className="py-16 px-4 sm:px-8 bg-gray-900 text-gray-100 max-w-7xl mx-auto">
            
            {/* Main Title (Reduced size and spacing) */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-4xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                Core AI Solutions
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-lg text-center mb-12 ${TEXT_MUTED}`}
                viewport={{ once: true }}
            >
                Intelligence tailored for your business, from model creation to cloud deployment.
            </motion.p>

            {/* Services Grid (More compact) */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" // Reduced gap
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.3 }}
            >
                {advancedServices.map((service, index) => (
                    <motion.div 
                        key={index} 
                        className={`relative p-6 rounded-xl shadow-xl ${BG_SECONDARY} border border-gray-700 flex flex-col items-start space-y-3 
                                    transition duration-300 ease-in-out hover:bg-gray-700/50 hover:shadow-cyan-700/50 hover:border-cyan-600/50`} // Reduced padding and advanced hover
                        variants={itemVariants}
                    >
                        {/* Icon Container (Reduced size) */}
                        <div className="p-2 bg-gray-700 rounded-lg border border-cyan-500/50">
                            {service.icon}
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mt-2">{service.title}</h3>
                        <p className={`text-sm ${TEXT_MUTED} flex-grow`}>{service.desc}</p> {/* Reduced font size */}
                        
                        {/* Subtle CTA/Indicator */}
                        <div className={`text-xs font-semibold ${ACCENT_CYAN} flex items-center pt-2`}>
                            View Case Study →
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}