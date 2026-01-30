"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background (Placeholder for Parallax Image) */}
            <div className="absolute inset-0 bg-neutral-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-gymBlack to-gymBlack opacity-80" />
            </div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="relative z-10 text-center px-4"
            >
                <motion.div variants={fadeUp} className="overflow-hidden mb-2">
                    <span className="inline-block border border-gymGold text-gymGold px-4 py-1 text-sm tracking-[0.2em] font-medium rounded-full uppercase">
                        Est. 2025
                    </span>
                </motion.div>

                <motion.h1 variants={fadeUp} className="text-7xl md:text-[10rem] font-oswald font-bold leading-none uppercase tracking-tighter text-white mix-blend-difference">
                    Fitness <br />
                    <span className="text-gymGold">Club.</span>
                </motion.h1>

                <motion.p variants={fadeUp} className="mt-6 text-xl md:text-2xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto">
                    No Pain. No Gain. <br />
                    <span className="text-sm text-gray-500">Transform your body, define your mind.</span>
                </motion.p>

                <motion.div variants={fadeUp} className="mt-10">
                    <button className="group relative px-8 py-4 bg-gymGold text-gymBlack font-bold uppercase tracking-widest text-sm overflow-hidden rounded-sm transition-transform hover:scale-105">
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">Join Now</span>
                        <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </button>
                </motion.div>
            </motion.div>

            {/* Decorative Lines/Grid (Reference: Hexagons/Lines) */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{ backgroundImage: "radial-gradient(#333 1px, transparent 1px)", backgroundSize: "40px 40px" }}
            />
        </section>
    );
}
