import React from 'react';
import { motion } from "framer-motion";
import { CheckCircle, Zap } from 'lucide-react'; // Removed X as all features are included

// Theme Constants (Keep consistent with previous files)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const BG_DARKER = "bg-gray-900";
const TEXT_MUTED = "text-gray-400";
const FEATURE_COLOR = "text-teal-400";

// Data structure for Engagement Models (Prices added and descriptions further shortened)
const pricingTiers = [
    { 
        name: "Concept Validation (PoC)", 
        desc: "Rapid feasibility testing and proof of concept delivery for quick executive review.",
        priceRange: "★☆☆ Investment", // Low end investment
        startPrice: "PKR 100K+ / $400+",
        features: [
            "Detailed Data Assessment & Prep",
            "Core Model Architecture Design",
            "Performance Baseline Report",
            "Jupyter Notebook & Code Delivery",
            "1 Week Post-Delivery Support",
            "Quick ROI Assessment Focus",
        ],
        cta: "Start Feasibility Study",
        highlight: false,
    },
    { 
        name: "MVP / Production System", 
        desc: "End-to-end delivery of a scalable, production-ready AI system with MLOps.",
        priceRange: "★★★ Investment", // High end investment
        startPrice: "PKR 400K+ / $1500+",
        features: [
            "Comprehensive Data Pipelines",
            "Production Model Optimization",
            "Automated MLOps CI/CD (Docker/K8s)",
            "Integrated Monitoring & Logging",
            "Interactive React Dashboard UI",
            "3 Months Production Support",
            "Cloud Cost-Optimized Deployment",
        ],
        cta: "Request Production Quote",
        highlight: true,
    },
    { 
        name: "Retainer & Dedicated Consulting", 
        desc: "Ongoing technical guidance, model maintenance, R&D, and dedicated engineering hours.",
        priceRange: "★★☆ Investment", // Medium/Ongoing investment
        startPrice: "Monthly PKR 200K+ / $800+",
        features: [
            "Fixed Monthly Dedicated Hours",
            "System Maintenance & Drift Monitoring",
            "Continuous Improvement (CI)",
            "Strategic AI Roadmap Consultation",
            "Priority Access & 24/7 SLA",
            "Full Team Integration",
        ],
        cta: "Discuss Long-Term Plan",
        highlight: false,
    },
];

const FeatureItem = ({ text }) => (
    <li className="flex items-start space-x-3 text-gray-200">
        <CheckCircle className={`w-5 h-5 flex-shrink-0 ${FEATURE_COLOR}`} /> 
        <span className="text-sm">{text}</span>
    </li>
);

export default function PricingSection() {
    
    // Framer Motion Variants for Staggered Load
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section id="pricing" className={`py-16 px-4 sm:px-8 ${BG_DARKER} text-gray-100 max-w-7xl mx-auto`}>
            
            {/* Main Title (Changed to reflect partnership) */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-5xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                AI Partnership Models
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-xl text-center mb-10 ${TEXT_MUTED}`}
                viewport={{ once: true }}
            >
                Custom solutions for Pakistan's businesses, designed for maximum impact and optimized cost.
            </motion.p>

            {/* Pricing Tiers Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.3 }}
            >
                {pricingTiers.map((tier, index) => (
                    <motion.div 
                        key={index} 
                        className={`p-8 rounded-2xl shadow-2xl flex flex-col h-full 
                                    ${tier.highlight ? 'bg-cyan-900/40 border-4 border-cyan-600' : `${BG_SECONDARY} border border-gray-700`}
                                    transition duration-300 ease-in-out hover:scale-[1.03] hover:shadow-cyan-900/80`}
                        variants={itemVariants}
                    >
                        {/* Title and Description */}
                        <div className="text-center mb-6">
                            <h3 className={`text-3xl font-extrabold ${tier.highlight ? ACCENT_CYAN : 'text-white'} flex items-center justify-center space-x-2`}>
                                {tier.highlight && <Zap className="w-6 h-6 animate-pulse" />}
                                <span>{tier.name}</span>
                            </h3>
                            <p className={`mt-2 ${TEXT_MUTED}`}>{tier.desc}</p>
                        </div>
                        
                        {/* Pricing/Value Indicator - Updated with actual price range */}
                        <div className="text-center my-6">
                            <p className={`text-xl font-bold ${ACCENT_CYAN}`}>Investment Level</p>
                            <p className={`text-4xl font-extrabold text-white mt-1`}>
                                {tier.priceRange}
                            </p>
                            <p className={`text-3xl font-extrabold ${ACCENT_CYAN} mt-3`}>
                                {tier.startPrice}
                            </p>
                            <p className={`text-xs ${TEXT_MUTED} mt-2`}>
                                Final Quote based on detailed scope.
                            </p>
                            <p className={`text-sm ${TEXT_MUTED} mt-1`}>PKR / USD Conversion Applied</p>
                        </div>

                        {/* Features List */}
                        <ul className="space-y-3 flex-grow mb-8">
                            {tier.features.map((feature, idx) => (
                                <FeatureItem key={idx} text={feature} />
                            ))}
                        </ul>

                        {/* CTA Button */}
                        <a 
                            href="#contact" 
                            className={`block w-full text-center py-3 rounded-xl font-bold text-gray-900 
                                        ${tier.highlight ? 'bg-cyan-400 hover:bg-cyan-300' : 'bg-gray-200 hover:bg-white'} 
                                        transition duration-200 shadow-lg`}
                        >
                            {tier.cta}
                        </a>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}