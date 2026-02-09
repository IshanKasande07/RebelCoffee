'use client';

import { motion } from 'framer-motion';

export default function OrderCTA() {
    return (
        <section className="relative z-10 min-h-[50vh] bg-[#050505] flex flex-col items-center justify-center py-20 border-t border-white/10">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center px-4"
            >
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
                    Experience the <span className="text-[#D4A373]">Deconstruction</span>
                </h2>

                <p className="text-gray-400 mb-12 max-w-lg mx-auto text-lg">
                    Masterfully balanced. Ethically sourced. Delivered cold to your door.
                </p>

                <button className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full border border-[#D4A373] text-white font-bold tracking-widest uppercase transition-all hover:text-black">
                    <div className="absolute inset-0 w-0 bg-[#D4A373] transition-all duration-[250ms] ease-out group-hover:w-full opacity-100"></div>
                    <span className="relative z-10">Order Your First Batch</span>
                </button>
            </motion.div>
        </section>
    );
}
