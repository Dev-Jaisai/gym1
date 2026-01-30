"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const features = [
    {
        title: "The Ride",
        desc: "Experience premium spin classes with immersive sound.",
        className: "md:col-span-1 md:row-span-1",
        bg: "bg-neutral-900"
    },
    {
        title: "Mind Body Burn",
        desc: "Yoga and Pilates fusion to strengthen your core.",
        className: "md:col-span-1 md:row-span-1",
        bg: "bg-neutral-800"
    },
    {
        title: "Cardio & Dance",
        desc: "High energy rhythm based workouts.",
        className: "md:col-span-1 md:row-span-1",
        bg: "bg-neutral-900"
    },
    {
        title: "Action Sports",
        desc: "Functional training for peak athletic performance.",
        className: "md:col-span-3 md:row-span-1",
        bg: "bg-gradient-to-r from-neutral-900 to-neutral-800"
    }
];

export default function FeatureGrid() {
    return (
        <section className="relative py-24 px-4 max-w-7xl mx-auto">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]"
            >
                {features.map((feat, i) => (
                    <motion.div
                        key={i}
                        variants={fadeUp}
                        className={cn(
                            "relative group overflow-hidden rounded-xl border border-white/5 p-8 flex flex-col justify-end transition-colors hover:border-gymGold/50",
                            feat.className,
                            feat.bg
                        )}
                    >
                        <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
                            <h3 className="text-3xl font-oswald font-bold uppercase text-white mb-2">{feat.title}</h3>
                            <p className="text-gray-400 font-light">{feat.desc}</p>
                        </div>

                        {/* Hover Glow */}
                        <div className="absolute inset-0 bg-gymGold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-gymGold blur-[100px] opacity-20 pointer-events-none" />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
