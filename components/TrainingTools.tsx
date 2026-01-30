"use client";
import { motion } from "framer-motion";

export default function TrainingTools() {
    return (
        <section className="relative h-[600px] flex items-center overflow-hidden">

            {/* Parallax Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-fixed"
                style={{ backgroundImage: "url('/assets/bg.jpg')" }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/80" />

            {/* Vertical Grid Lines (Matches About Section) */}
            <div
                className="absolute inset-0 pointer-events-none opacity-10"
                style={{
                    backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 199px, #fff 200px)",
                }}
            />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">

                    {/* Title */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-4 border-r border-white/10 pr-8 h-full flex items-center"
                    >
                        <h2 className="text-4xl md:text-6xl font-oswald font-bold uppercase text-white leading-tight">
                            Advanced <br />
                            Training Tools
                        </h2>
                    </motion.div>

                    {/* Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="md:col-span-4 h-full flex items-center"
                    >
                        <p className="text-gray-300 text-sm md:text-base max-w-sm leading-relaxed">
                            We offer state-of-the-art modern equipment, providing fitness enthusiasts with the best tools to achieve their goals effectively and safely.
                        </p>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="md:col-span-4 flex justify-start md:justify-end border-l border-white/10 pl-8 h-full items-center"
                    >
                        <button className="bg-red-700 hover:bg-red-800 text-white font-oswald font-bold uppercase text-sm px-8 py-3 skew-x-[-10deg] transition-all flex items-center gap-2 group">
                            VIEW DETAILS
                            <span className="group-hover:translate-x-1 transition-transform">➜</span>
                        </button>
                    </motion.div>

                </div>
            </div>

        </section>
    );
}
