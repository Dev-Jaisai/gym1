"use client";
import { motion } from "framer-motion";

export default function ScrollMarquee() {
    return (
        <div className="relative w-full py-10 bg-gymGold overflow-hidden rotate-[-2deg] scale-110 z-20 mix-blend-hard-light">
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-8 text-6xl md:text-8xl font-oswald font-bold text-black uppercase tracking-tighter"
                    animate={{ x: "-100%" }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                >
                    <span>TRAIN HARD.</span>
                    <span className="text-white ml-8">NO PAIN NO GAIN.</span>
                    <span className="ml-8">JOIN THE ELITE.</span>
                    <span className="text-white ml-8">TRAIN HARD.</span>
                    <span className="ml-8">NO PAIN NO GAIN.</span>
                    <span className="text-white ml-8">JOIN THE ELITE.</span>
                </motion.div>

                <motion.div
                    className="flex gap-8 text-6xl md:text-8xl font-oswald font-bold text-black uppercase tracking-tighter ml-8"
                    animate={{ x: "-100%" }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                >
                    <span>TRAIN HARD.</span>
                    <span className="text-white ml-8">NO PAIN NO GAIN.</span>
                    <span className="ml-8">JOIN THE ELITE.</span>
                    <span className="text-white ml-8">TRAIN HARD.</span>
                    <span className="ml-8">NO PAIN NO GAIN.</span>
                    <span className="text-white ml-8">JOIN THE ELITE.</span>
                </motion.div>
            </div>
        </div>
    );
}
