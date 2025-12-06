import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Clock } from 'lucide-react';

// Theme Constants (Maintaining the professional dark/cyan theme)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const BG_DARKER = "bg-gray-900";
const TEXT_MUTED = "text-gray-400";

// Details extracted from CV
const CONTACT_EMAIL = "shehreyarnawaz0@gmail.com";
const CONTACT_PHONE = "+923180436804 (WhatsApp Preferred)";
const CONTACT_LOCATION = "Lahore, Punjab | Remote Worldwide";
const LINKEDIN_URL = "https://www.linkedin.com/in/shehreyar-nawaz-446657360";

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

    // Dummy Submission Handler (Replace with actual backend logic later)
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        // Simple form validation check
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            setSubmitStatus('error_validation');
            setIsSubmitting(false);
            return;
        }

        // Simulate API call delay (700ms)
        setTimeout(() => {
            console.log("Form Data Submitted (Mock):", formData);
            
            // Success Mock
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ name: '', email: '', company: '', subject: '', message: '' }); // Clear form

            // Clear status after 5 seconds
            setTimeout(() => setSubmitStatus(null), 5000); 

        }, 700);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const inputClasses = `w-full p-3 rounded-lg ${BG_DARKER} border border-gray-700 text-gray-100 placeholder-gray-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition`;

    return (
        <section id="contact" className={`py-20 px-4 sm:px-8 ${BG_SECONDARY} text-gray-100 max-w-7xl mx-auto`}>
            
            {/* Main Title: Attractive & Client-Friendly Heading */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-5xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                Ready to Build the Future?
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-xl text-center mb-16 ${TEXT_MUTED}`}
                viewport={{ once: true }}
            >
                Let's discuss how Data Science and MLOps can transform your business operations.
            </motion.p>

            {/* Contact Grid: Form (Left) and Details (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                
                {/* === Direct Contact Details (Right Column) === */}
                <motion.div 
                    className="lg:col-span-1 space-y-8 p-6 rounded-xl bg-gray-900 border border-gray-700 h-full"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <h3 className="text-2xl font-bold text-white border-b border-cyan-400/50 pb-3">Direct Connect</h3>

                    {/* Email */}
                    <div className="flex items-start space-x-4">
                        <Mail className={`w-6 h-6 ${ACCENT_CYAN} flex-shrink-0 mt-1`} />
                        <div>
                            <p className="font-semibold text-lg text-white">Primary Email</p>
                            <a href={`mailto:${CONTACT_EMAIL}`} className={`${TEXT_MUTED} hover:text-cyan-400 transition`}>{CONTACT_EMAIL}</a>
                        </div>
                    </div>

                    {/* Phone/WhatsApp */}
                    <div className="flex items-start space-x-4">
                        <Phone className={`w-6 h-6 ${ACCENT_CYAN} flex-shrink-0 mt-1`} />
                        <div>
                            <p className="font-semibold text-lg text-white">Phone / WhatsApp</p>
                            <p className={TEXT_MUTED}>{CONTACT_PHONE}</p>
                            <p className="text-sm text-cyan-500 mt-1">For quick communication and urgent matters.</p>
                        </div>
                    </div>
                    
                    {/* Location & Timezone */}
                    <div className="flex items-start space-x-4">
                        <MapPin className={`w-6 h-6 ${ACCENT_CYAN} flex-shrink-0 mt-1`} />
                        <div>
                            <p className="font-semibold text-lg text-white">Location</p>
                            <p className={TEXT_MUTED}>{CONTACT_LOCATION}</p>
                        </div>
                    </div>
                    
                    {/* Expected Response Time */}
                    <div className="flex items-start space-x-4">
                        <Clock className={`w-6 h-6 ${ACCENT_CYAN} flex-shrink-0 mt-1`} />
                        <div>
                            <p className="font-semibold text-lg text-white">Response Time</p>
                            <p className={TEXT_MUTED}>Within 12-24 hours</p>
                            <p className="text-sm text-gray-500 mt-1">PST (Pakistan Standard Time)</p>
                        </div>
                    </div>

                    {/* Social/Code Links */}
                    <div className="pt-6 border-t border-gray-700/50">
                        <h4 className="text-xl font-semibold mb-3 text-white">Connect Professionally</h4>
                        <div className="flex space-x-4">
                            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full ${ACCENT_CYAN} hover:bg-cyan-500 transition duration-300`} aria-label="LinkedIn Profile">
                                <Linkedin className="w-6 h-6 text-gray-900" />
                            </a>
                            <a href="https://github.com/shehreyarnawaz" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full ${ACCENT_CYAN} hover:bg-cyan-500 transition duration-300`} aria-label="GitHub Profile">
                                <Github className="w-6 h-6 text-gray-900" />
                            </a>
                        </div>
                    </div>

                </motion.div>
                
                {/* === Contact Form (Left Column) === */}
                <motion.div 
                    className="lg:col-span-2"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Full Name */}
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your Full Name*"
                                required
                                className={inputClasses}
                            />
                            {/* Email */}
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Professional Email Address*"
                                required
                                className={inputClasses}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Company */}
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Company/Organization (Optional)"
                                className={inputClasses}
                            />
                            {/* Subject/Service */}
                            <select
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className={inputClasses}
                            >
                                <option value="" disabled>Select Service of Interest*</option>
                                <option value="MLOps Implementation">MLOps Implementation / Productionization</option>
                                <option value="AI Consulting">AI Strategy & Consulting</option>
                                <option value="Model Development">Custom Model Development (DL/NLP)</option>
                                <option value="Web/Frontend">Frontend Development (React)</option>
                                <option value="General Inquiry">General Inquiry / Partnership</option>
                            </select>
                        </div>

                        {/* Message */}
                        <textarea
                            name="message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell me about your project or requirement in detail*"
                            required
                            className={inputClasses}
                        ></textarea>

                        {/* Submission Status Message */}
                        {submitStatus === 'success' && (
                            <div className="p-4 bg-green-900/50 text-green-400 rounded-lg border border-green-700">
                                Success! Your message has been sent. I will get back to you within 24 hours.
                            </div>
                        )}
                        {submitStatus === 'error' && (
                            <div className="p-4 bg-red-900/50 text-red-400 rounded-lg border border-red-700">
                                Error: Failed to send message. Please contact me directly via email.
                            </div>
                        )}
                        {submitStatus === 'error_validation' && (
                            <div className="p-4 bg-yellow-900/50 text-yellow-400 rounded-lg border border-yellow-700">
                                Please fill out all required fields marked with an asterisk (*).
                            </div>
                        )}

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isSubmitting}
                            className={`w-full py-3 rounded-lg text-lg font-semibold transition duration-300 
                                ${ACCENT_CYAN} bg-gray-900 border border-cyan-600 shadow-xl shadow-cyan-900/40
                                ${isSubmitting ? 'opacity-60 cursor-not-allowed' : 'hover:bg-cyan-600 hover:text-gray-900'}`
                            }
                        >
                            {isSubmitting ? 'Sending Request...' : 'Send Request'}
                        </motion.button>
                        
                    </form>
                </motion.div>
            </div>
        </section>
    );
}