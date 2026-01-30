"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const slides = [
    {
        id: 1,
        image: "/assets/muscular-man-doing-push-ups-one-hand.jpg",
        thumb: "/assets/muscular-man-doing-push-ups-one-hand.jpg",
    },
    {
        id: 2,
        image: "/assets/training-cross-fit-gym.jpg",
        thumb: "/assets/training-cross-fit-gym.jpg",
    },
    {
        id: 3,
        image: "/assets/muscular-man-doing-crunches-floor.jpg",
        thumb: "/assets/muscular-man-doing-crunches-floor.jpg",
    },
    {
        id: 4,
        image: "/assets/Whisk_59516e716872563a6224dc75f06c2bcadr.png",
        thumb: "/assets/Whisk_59516e716872563a6224dc75f06c2bcadr.png",
    }
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);

    // Auto-play interval: 5 seconds (Slower feel)
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden bg-black text-white">
            {/* Background Image with Transition */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2.5, ease: "easeInOut" }} // Much slower, cinematic fade
                    className="absolute inset-0"
                >
                    <Image
                        src={slides[current].image}
                        alt="Hero background"
                        fill
                        priority={true} // Prioritize loading the hero image
                        className="object-cover object-center"
                        quality={90}
                    />
                    {/* Dark Gradient Overlay for text readability & blue ambient feel */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                    <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay" />
                </motion.div>
            </AnimatePresence>

            {/* Main Content Layout */}
            <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 pt-20 z-10">

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full max-w-[1400px] mx-auto h-full items-center">

                    {/* Left Content */}
                    <div className="md:col-span-8 flex flex-col justify-center h-full relative">

                        {/* Top Description */}
                        <motion.div
                            key={`desc-${current}`}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2, duration: 1.5 }} // Slower text entry
                            className="mb-8"
                        >
                            <p className="text-gray-300 max-w-sm text-sm leading-relaxed mb-4">
                                Transform your body, Build your <br />
                                muscle, build your strength. <br />
                                Start your journey now.
                            </p>
                            <p className="font-bold text-white text-sm">Since — 2016</p>
                        </motion.div>

                        {/* Main Headline "GROW YOUR POWER" */}
                        <div className="relative font-oswald font-bold uppercase leading-none tracking-tighter">
                            <motion.div
                                key={`grow-${current}`}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 1.2 }}
                                className="flex items-center gap-4 text-6xl md:text-[8rem] text-white"
                            >
                                <span>GROW</span>
                                {/* Inline Image Thumbnail Style */}
                                <div className="h-16 w-24 md:h-24 md:w-32 border-2 border-red-600 rounded-sm overflow-hidden bg-neutral-800 hidden md:block relative">
                                    <Image src="/assets/muscular-man-doing-push-ups-one-hand.jpg" alt="thumbnail" fill className="object-cover opacity-80" />
                                </div>
                                <span>YOUR</span>
                            </motion.div>

                            <motion.div
                                key={`power-${current}`}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8, duration: 1.2 }} // Staggered and slow
                                className="flex items-center gap-4 text-6xl md:text-[8rem] text-red-600"
                            >
                                {/* Another Inline Element */}
                                <div className="h-16 w-24 md:h-24 md:w-32 border-2 border-white rounded-sm overflow-hidden bg-neutral-800 hidden md:block relative">
                                    <Image src="/assets/training-cross-fit-gym.jpg" alt="thumbnail" fill className="object-cover" />
                                </div>
                                <span>POWER</span>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Side - Thumbnails Navigation */}
                    <div className="md:col-span-4 flex flex-col justify-center items-end h-full gap-4">
                        {slides.map((slide, index) => (
                            <div
                                key={slide.id}
                                onClick={() => setCurrent(index)}
                                className={cn(
                                    "relative w-24 h-24 md:w-32 md:h-32 border-2 cursor-pointer transition-all duration-300 group overflow-hidden",
                                    current === index ? "border-red-600 scale-105" : "border-gray-600 opacity-60 hover:opacity-100"
                                )}
                            >
                                <Image src={slide.thumb} alt="thumb" fill className="object-cover" />
                                {current === index && (
                                    <div className="absolute inset-0 bg-red-600/20" />
                                )}
                                {/* Loading bar for auto-play visual */}
                                {current === index && (
                                    <motion.div
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 5, ease: "linear" }}
                                        className="absolute bottom-0 left-0 h-1 bg-red-600"
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                </div>
            </div>

        </section>
    );
}
