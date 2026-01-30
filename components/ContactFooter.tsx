"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

export default function ContactFooter() {
    return (
        <section className="relative py-20 px-4 flex flex-col items-center justify-center bg-gymBlack border-t border-neutral-900">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
            >
                <h2 className="text-4xl md:text-6xl font-oswald font-bold uppercase mb-8">
                    Ready to <span className="text-gymGold">Start?</span>
                </h2>
                <a href="#" className="inline-block px-8 py-3 bg-white text-black font-bold uppercase tracking-widest hover:bg-gymGold transition-colors">
                    Get Membership
                </a>
            </motion.div>

            <footer className="absolute bottom-4 text-xs text-neutral-600 uppercase tracking-widest">
                © 2025 Gym One. All Rights Reserved.
            </footer>
        </section>
    );
}
