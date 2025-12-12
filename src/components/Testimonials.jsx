import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

// Theme Constants (Keep consistent with previous files)
const ACCENT_CYAN = "text-cyan-400";
const BG_SECONDARY = "bg-gray-800"; 
const BG_DARKER = "bg-gray-900";
const TEXT_MUTED = "text-gray-400";
const STAR_COLOR = "text-yellow-400"; // Ratings ke liye yellow color

// Data structure for Testimonials (UPDATED for Alina Khan: SQA, Front-End, Design)
const testimonials = [
    { 
        quote: "The comprehensive SQA audit Alina performed was critical. Her detailed bug reporting in JIRA and focus on complex edge cases significantly raised our product's reliability before launch.",
        name: "Jawad Siddiqui",
        title: "Product Manager",
        company: "FinTrack Systems (Lahore)",
        rating: 5,
        highlight: true, // Featured testimonial
    },
    { 
        quote: "Alina delivered a highly responsive and visually stunning website using modern front-end practices (HTML/CSS/JS). The code quality was excellent, making our back-end integration seamless.",
        name: "Mariam Hassan",
        title: "Lead Developer",
        company: "Digital Wave Agency (Karachi)",
        rating: 5,
        highlight: false,
    },
    { 
        quote: "We relied on Alina for our mobile app's high-fidelity UI mockups in Figma and branding assets. Her design work was professional, fast, and perfectly translated to development requirements.",
        name: "Farhan Iqbal",
        title: "Creative Director",
        company: "Studio Ignite (Islamabad)",
        rating: 4,
        highlight: false,
    },
];

const RatingStars = ({ count }) => (
    <div className="flex space-x-1">
        {Array(count).fill(0).map((_, i) => (
            <Star key={i} className={`w-4 h-4 fill-current ${STAR_COLOR}`} />
        ))}
    </div>
);

export default function TestimonialSection() {
    
    // State for Carousel Index
    const [currentIndex, setCurrentIndex] = useState(0);
    const totalTestimonials = testimonials.length;
    const intervalTime = 7000; // 7 seconds for auto-scroll

    // Carousel Navigation Logic
    const goToPrev = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? totalTestimonials - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const goToNext = () => {
        const isLastSlide = currentIndex === totalTestimonials - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    // Auto-Scroll Logic using useEffect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => 
                (prevIndex + 1) % totalTestimonials
            );
        }, intervalTime); 

        return () => clearInterval(interval);
    }, [totalTestimonials]); 

    return (
        <section id="testimonials" className={`py-20 px-4 sm:px-8 ${BG_DARKER} text-gray-100 max-w-7xl mx-auto`}>
            
            {/* Main Title - UPDATED CONTENT */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`text-5xl font-extrabold mb-3 text-center ${ACCENT_CYAN}`}
                viewport={{ once: true }}
            >
                Client & Collaboration Feedback
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`text-xl text-center mb-16 ${TEXT_MUTED}`}
                viewport={{ once: true }}
            >
                Demonstrating the value of quality assurance, robust development, and aesthetic design.
            </motion.p>

            {/* Testimonials Carousel Container */}
            <div className="relative max-w-6xl mx-auto overflow-hidden rounded-xl shadow-2xl">
                
                {/* Inner Flex Container (Moves horizontally) */}
                <motion.div
                    className="flex w-full"
                    animate={{ x: `-${currentIndex * 100}%` }}
                    transition={{ type: "tween", duration: 1.0, ease: "easeInOut" }} // Slightly faster transition
                >
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={index} 
                            className="w-full flex-shrink-0"
                        >
                            <div 
                                className={`p-8 md:p-12 flex flex-col items-center text-center 
                                            ${testimonial.highlight ? 'bg-cyan-900/40 border-4 border-cyan-600' : BG_SECONDARY}
                                            border border-gray-700 h-full transition duration-500`} // Added transition for card background
                            >
                                {/* Quote Icon and Rating */}
                                <div className="flex justify-center items-center mb-6">
                                    <Quote className={`w-10 h-10 ${ACCENT_CYAN} rotate-180 mr-2`} />
                                    <RatingStars count={testimonial.rating} />
                                </div>
                                
                                {/* The Testimonial Quote - Larger, more prominent text */}
                                <p className="text-2xl italic text-gray-200 flex-grow leading-relaxed mb-8 font-light">
                                    "{testimonial.quote}"
                                </p>
                                
                                {/* Client Details - Updated Typography */}
                                <div className="pt-4 border-t border-gray-700/50 w-full">
                                    <p className="text-xl font-bold text-white">{testimonial.name}</p>
                                    <p className={`text-base ${ACCENT_CYAN}`}>{testimonial.title}</p>
                                    <p className={`text-sm ${TEXT_MUTED}`}>{testimonial.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
                
                {/* Navigation Arrows (Prev) - Styled for visibility */}
                <button 
                    onClick={goToPrev} 
                    className={`absolute left-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full ${BG_SECONDARY} border border-cyan-600/50 text-white shadow-2xl transition hover:bg-cyan-600/50 ml-4 hidden md:block z-10`}
                    aria-label="Previous Testimonial"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                
                {/* Navigation Arrows (Next) - Styled for visibility */}
                <button 
                    onClick={goToNext} 
                    className={`absolute right-0 top-1/2 transform -translate-y-1/2 p-3 rounded-full ${BG_SECONDARY} border border-cyan-600/50 text-white shadow-2xl transition hover:bg-cyan-600/50 mr-4 hidden md:block z-10`}
                    aria-label="Next Testimonial"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>

                {/* Dot Indicators */}
                <div className="flex justify-center space-x-2 mt-6">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ease-in-out ${
                                index === currentIndex ? 'bg-cyan-400 w-5' : 'bg-gray-600'
                            }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}