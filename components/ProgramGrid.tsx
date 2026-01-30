"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const programs = [
    {
        title: "Body Building",
        desc: "Build strength and muscle with our premium weight section.",
        icon: "💪"
    },
    {
        title: "Aerobics",
        desc: "High intensity rhythm cardio to burn calories.",
        icon: "🏃"
    },
    {
        title: "Yoga",
        desc: "Find balance and flexibility with expert instructors.",
        icon: "🧘"
    },
    {
        title: "Crossfit",
        desc: "Functional high-intensity training for total fitness.",
        icon: "🔥"
    }
];

export default function ProgramGrid() {
    return (
        <section className="py-24 bg-gymBlack px-4">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.h2
                        variants={fadeUp}
                        className="text-gymGold text-sm font-bold tracking-widest uppercase mb-2"
                    >
                        Our Classes
                    </motion.h2>
                    <div className="overflow-hidden">
                        <motion.h3
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "backOut" }}
                            className="text-4xl md:text-6xl font-oswald font-bold text-white uppercase"
                        >
                            WHAT WE OFFER
                        </motion.h3>
                    </div>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {programs.map((prog, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUp}
                            className="group relative bg-neutral-900 p-8 h-[300px] flex flex-col justify-between border-t-2 border-transparent hover:border-gymGold transition-all duration-300 hover:bg-neutral-800"
                        >
                            <div className="text-4xl absolute top-8 right-8 grayscale group-hover:grayscale-0 transition-all">
                                {prog.icon}
                            </div>

                            <div className="mt-auto relative z-10">
                                <h4 className="text-2xl font-oswald font-bold text-white uppercase mb-2">{prog.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">{prog.desc}</p>

                                <a href="#" className="inline-flex items-center text-gymGold text-sm font-bold uppercase tracking-wider group-hover:gap-2 transition-all">
                                    Join Now <span>→</span>
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
