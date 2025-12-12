import React from 'react';
import { motion } from "framer-motion";
import { CheckCircle, Zap } from 'lucide-react';

// Theme Constants (Keep consistent with previous files)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const BG_DARKER = "bg-gray-900";
const TEXT_MUTED = "text-gray-400";
const FEATURE_COLOR = "text-teal-400";

// Data structure for Service Offerings (UPDATED for Alina Khan: SQA, Frontend, Design)
const serviceTiers = [
    { 
        name: "Quality Assurance Audit", 
        desc: "Deep-dive manual testing and SQA strategy formulation to ensure core product stability and function.",
        priceRange: "★☆☆ Short-Term", 
        startPrice: "Project-Based (Audit)",
        features: [
            "Comprehensive Manual Testing",
            "Detailed Bug Reporting (JIRA/Postman)",
            "SDLC/STLC Compliance Check",
            "Full Test Case Documentation",
            "Cross-Browser Compatibility Review",
            "1 Week Post-Audit Consultation",
        ],
        cta: "Request Quality Audit",
        highlight: false,
    },
    { 
        name: "Full Product Quality & Build", 
        desc: "End-to-end service combining robust SQA with the development of high-quality, responsive front-end interfaces.",
        priceRange: "★★★ Project Engagement", 
        startPrice: "Custom Quote (E2E)",
        features: [
            "All QA Audit Features",
            "Responsive Front-End Development (HTML/CSS/JS)",
            "UI Implementation (Bootstrap/Design Specs)",
            "Version Control Integration (Git/GitHub)",
            "Agile Sprint Participation",
            "Post-Launch Defect Support (30 Days)",
            "Focus on Code & Test Efficiency",
        ],
        cta: "Discuss Full Project Scope",
        highlight: true,
    },
    { 
        name: "Design & Asset Creation", 
        desc: "Creation of engaging digital visuals, content assets, and high-fidelity prototypes using Adobe Suite and Figma.",
        priceRange: "★★☆ Asset / Time-Based", 
        startPrice: "Asset/Hour Estimate",
        features: [
            "UI/UX Design Mockups (Figma)",
            "Custom Graphic & Branding Assets",
            "Logo/Illustration Design (Adobe Illustrator)",
            "Content Quality Review",
            "Delivery of Source Files",
            "Iterative Feedback & Refinement",
        ],
        cta: "Inquire About Design Needs",
        highlight: false,
    },
];

const FeatureItem = ({ text }) => (
    <li className="flex items-start space-x-3 text-gray-200">
        <CheckCircle className={`w-5 h-5 flex-shrink-0 ${FEATURE_COLOR}`} /> 
        {/* Responsive text size for feature items */}
        <span className="text-base sm:text-sm">{text}</span>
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
        // Responsive section padding (py-12 for mobile/tablet, py-16 for desktop)
        <section id="services" className={`py-12 lg:py-16 px-4 md:px-8 ${BG_DARKER} text-gray-100 max-w-7xl mx-auto`}>
            
            {/* Main Title - UPDATED */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                // Responsive title size (text-4xl for mobile, sm:text-5xl for tablet/desktop)
                className={`text-4xl sm:text-5xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                Software Service Offerings
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                // Responsive text size (text-lg for mobile, sm:text-xl for tablet/desktop)
                className={`text-lg sm:text-xl text-center mb-8 md:mb-10 ${TEXT_MUTED} max-w-3xl mx-auto`}
                viewport={{ once: true }}
            >
                Flexible engagement models tailored for **Software Quality Assurance**, **Front-End Development**, and **Digital Design**.
            </motion.p>

            {/* Service Tiers Grid (Using serviceTiers) */}
            <motion.div
                // Core responsiveness: grid-cols-1 (mobile) to md:grid-cols-3 (tablet/desktop)
                // Responsive gap size (gap-6 for mobile, md:gap-8 for tablet/desktop)
                className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
                initial="hidden"
                whileInView="visible"
                variants={containerVariants}
                viewport={{ once: true, amount: 0.3 }}
            >
                {serviceTiers.map((tier, index) => (
                    <motion.div 
                        key={index} 
                        // Responsive card padding (p-6 for mobile, lg:p-8 for desktop)
                        className={`p-6 lg:p-8 rounded-2xl shadow-2xl flex flex-col h-full 
                                     ${tier.highlight ? 'bg-cyan-900/40 border-4 border-cyan-600' : `${BG_SECONDARY} border border-gray-700`}
                                     transition duration-300 ease-in-out hover:scale-[1.03] hover:shadow-cyan-900/80`}
                        variants={itemVariants}
                    >
                        {/* Title and Description */}
                        <div className="text-center mb-6">
                            {/* Responsive title size (text-2xl for mobile, lg:text-3xl for desktop) */}
                            <h3 className={`text-2xl lg:text-3xl font-extrabold ${tier.highlight ? ACCENT_CYAN : 'text-white'} flex items-center justify-center space-x-2`}>
                                {tier.highlight && <Zap className="w-6 h-6 animate-pulse" />}
                                <span>{tier.name}</span>
                            </h3>
                            <p className={`mt-2 ${TEXT_MUTED} text-sm`}>{tier.desc}</p>
                        </div>
                        
                        {/* Project Type / Value Indicator - UPDATED */}
                        <div className="text-center my-6">
                            <p className={`text-lg font-bold ${ACCENT_CYAN}`}>Project Type</p>
                            {/* Responsive price range size */}
                            <p className={`text-3xl sm:text-4xl font-extrabold text-white mt-1`}>
                                {tier.priceRange}
                            </p>
                            {/* Responsive start price size - Now used for Scope Indicator */}
                            <p className={`text-2xl sm:text-3xl font-extrabold ${ACCENT_CYAN} mt-3`}>
                                {tier.startPrice}
                            </p>
                            <p className={`text-xs ${TEXT_MUTED} mt-2`}>
                                Contact for a detailed scope and cost estimate.
                            </p>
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
                            className={`block w-full text-center py-3.5 rounded-xl font-bold text-gray-900 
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