'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import GlitchHeader from './GlitchHeader';

const faqs = [
    {
        question: "Is this actually legal?",
        answer: "100% legal. 100% chaos. We're just coffee with attitude. FDA-approved ingredients, rebellious spirit. No laws were broken in the making of this beverage."
    },
    {
        question: "Will this kill me?",
        answer: "Nope, we won't kill you. Just your midday crash. Each can contains 300mg of caffeine—about 3 cups of coffee. If you have a heart condition or caffeine sensitivity, maybe sit this one out."
    },
    {
        question: "How do I cancel my subscription?",
        answer: "No dark patterns here. Log into your account, hit 'Manage Subscription,' and cancel anytime. No questions asked. No guilt trips. We're rebels, not monsters."
    },
    {
        question: "What's the shelf life?",
        answer: "12 months from production date. But let's be real—this won't last that long in your fridge. Store it cold, drink it colder."
    },
    {
        question: "Do you ship internationally?",
        answer: "Currently shipping within the US only. International chaos coming soon. Sign up for notifications if you're outside the States."
    },
    {
        question: "What if I don't like it?",
        answer: "First time for everything. If you're not satisfied, contact us within 30 days for a refund. Keep the cans—fuel someone else's chaos."
    }
];

const contactMethods = [
    {
        icon: "📧",
        title: "EMAIL",
        detail: "chaos@adrenalinerebel.com",
        description: "Response within 24 hours (usually faster)"
    },
    {
        icon: "💬",
        title: "LIVE CHAT",
        detail: "Bottom right corner",
        description: "Mon-Fri, 9AM-6PM PST"
    },
    {
        icon: "📞",
        title: "PHONE",
        detail: "1-800-FUEL-NOW",
        description: "For urgent matters only"
    }
];

export default function SupportSection() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <section className="relative bg-void-black py-12 md:py-16 lg:py-20 overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(#BFFF0A 1px, transparent 1px), linear-gradient(90deg, #BFFF0A 1px, transparent 1px)`,
                    backgroundSize: '50px 50px'
                }} />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-6 px-4 py-1 border border-acid-green text-acid-green font-mono text-xs tracking-widest"
                    >
                        🛠️ SUPPORT HQ 🛠️
                    </motion.div>
                    <div className="mb-4">
                        <GlitchHeader text="SUMMON THE CHAOS TEAM" size="lg" />
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="font-mono text-white/60 text-sm mt-4 max-w-2xl mx-auto"
                    >
                        Questions? Issues? Just want to chat about extreme sports and caffeine? We got you.
                    </motion.p>
                </div>

                {/* FAQ Section */}
                <div className="mb-20">
                    <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-black text-white mb-6 md:mb-8 uppercase">
                        FREQUENTLY ASKED QUESTIONS
                    </h3>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-acid-green/5 transition-colors"
                                >
                                    <span className="font-mono text-white font-bold text-sm md:text-base">
                                        {faq.question}
                                    </span>
                                    <span className="text-acid-green text-2xl">
                                        {openFaq === index ? '−' : '+'}
                                    </span>
                                </button>
                                {openFaq === index && (
                                    <div className="px-6 pb-4 border-t border-white/10">
                                        <p className="font-mono text-white/70 text-sm leading-relaxed pt-4">
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Wholesale & Store Locator */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Wholesale */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="border-2 border-acid-green bg-black/60 backdrop-blur-sm p-8"
                    >
                        <h3 className="font-display text-2xl md:text-3xl font-black text-acid-green mb-4 uppercase">
                            FUEL YOUR BUSINESS
                        </h3>
                        <p className="font-mono text-white/70 text-sm mb-6 leading-relaxed">
                            Stock the rebellion. Wholesale inquiries for gyms, adventure shops, and retailers who get it.
                        </p>
                        <button className="px-6 py-3 bg-acid-green text-void-black font-display font-black text-sm tracking-wide hover:bg-caution-yellow transition-colors">
                            WHOLESALE INQUIRY
                        </button>
                    </motion.div>

                    {/* Store Locator */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="border-2 border-white/20 bg-black/60 backdrop-blur-sm p-8"
                    >
                        <h3 className="font-display text-2xl md:text-3xl font-black text-white mb-4 uppercase">
                            FIND US IRL
                        </h3>
                        <p className="font-mono text-white/70 text-sm mb-6 leading-relaxed">
                            Available at select retailers. Enter your zip code to find the nearest chaos supplier.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="ZIP CODE"
                                className="flex-1 px-4 py-3 bg-void-black border border-white/20 text-white font-mono text-sm focus:border-acid-green focus:outline-none"
                            />
                            <button className="px-6 py-3 bg-white text-void-black font-display font-black text-sm tracking-wide hover:bg-acid-green transition-colors">
                                FIND
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
