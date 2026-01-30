"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useInView, animate } from "framer-motion";
import { fadeUp } from "@/lib/animations";

// Casino-style counter component
const CountingNumber = ({ value, suffix }: { value: number, suffix: string }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            // "High to low speed" -> easeOutCirc or easeOutExpo gives a nice "brake" feel
            const controls = animate(0, value, {
                duration: 2.5,
                ease: "circOut",
                onUpdate: (latest) => setDisplayValue(Math.floor(latest))
            });
            return () => controls.stop();
        }
    }, [isInView, value]);

    return <span ref={ref}>{displayValue}{suffix}</span>;
};

export default function AboutSection() {
    const videoRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: videoRef,
        offset: ["start end", "end start"]
    });

    // Smooth out the scroll progress with spring physics
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50, // Lazier
        damping: 20,
        restDelta: 0.001
    });

    // Video scales up smoothly as you scroll past it
    const scale = useTransform(smoothProgress, [0, 0.5], [0.8, 1]);
    const opacity = useTransform(smoothProgress, [0, 0.3], [0, 1]);

    // CTA Scroll Animation
    const ctaRef = useRef(null);
    const { scrollYProgress: ctaProgress } = useScroll({
        target: ctaRef,
        offset: ["start end", "end center"]
    });

    // Transform scroll progress to X-axis movement
    // "Left to Right" -> Starts Left (-100px), Ends Center (0)
    // "Right to Left" -> Starts Right (100px), Ends Center (0)
    const xLeft = useTransform(ctaProgress, [0, 1], [-150, 0]);
    const xRight = useTransform(ctaProgress, [0, 1], [150, 0]);
    const ctaOpacity = useTransform(ctaProgress, [0, 0.5], [0, 1]);

    return (
        <section className="relative py-24 bg-gymBlack text-white overflow-hidden">
            {/* Background with VSUBTLE Dark Vertical Lines (Phantom Look) */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    background: "repeating-linear-gradient(90deg, #000000, #000000 40px, #080000 40px, #080000 80px)",
                    maskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)"
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 text-center h-full flex flex-col justify-center">

                {/* Headers - Exact Replica of Reference */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-12 relative py-12"
                >
                    {/* Background "ABOUT US" Text - Restored Visibility 
                        Matches second image: Visible dark grey, distinct from BG.
                    */}
                    <h2 className="text-[10rem] md:text-[15rem] font-oswald font-bold uppercase text-white/5 leading-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full -z-10 tracking-tighter whitespace-nowrap">
                        ABOUT US
                    </h2>

                    {/* Foreground Content */}
                    <div className="relative z-10">
                        <p className="max-w-5xl mx-auto text-white font-oswald text-xl md:text-4xl font-bold uppercase leading-snug tracking-wider">
                            GYM & FITNESS AGENCY IS DEDICATED TO <br className="hidden md:block" />
                            EMPOWERING YOUR HEALTH AND WELLNESS <br className="hidden md:block" />
                            JOURNEY AND WE PROVIDE EXPERT FITNESS <br className="hidden md:block" />
                            COACHING, PERSONALIZED NUTRITION PLANS, <br className="hidden md:block" />
                            AND THE RESOURCES YOU NEED TO ACHIEVE <br className="hidden md:block" />
                            YOUR BEST SELF.
                        </p>
                    </div>
                </motion.div>

                {/* Video Placeholder - Scroll Scale Effect */}
                <motion.div
                    ref={videoRef}
                    style={{ scale, opacity }}
                    className="relative w-full aspect-video md:aspect-[21/9] max-w-5xl mx-auto mb-16 overflow-hidden rounded-sm group cursor-pointer border border-neutral-800"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: "url('/assets/bg.jpg')" }}
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-red-700 flex items-center justify-center text-white text-2xl shadow-lg transition-transform group-hover:scale-110">
                            ▶
                        </div>
                    </div>
                </motion.div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-12">
                    {[
                        { val: 98, suffix: "%", label: "Customer Satisfaction" },
                        { val: 50, suffix: "+", label: "Trainers" },
                        { val: 5, suffix: "+", label: "Years of Experience" }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            className="text-left md:text-center p-4 bg-neutral-900/50 border-l-4 border-red-700 md:border-l-0 md:border-t-4"
                        >
                            <h3 className="text-4xl md:text-6xl font-oswald font-bold text-white mb-2 tabular-nums">
                                <CountingNumber value={stat.val} suffix={stat.suffix} />
                            </h3>
                            <p className="text-gray-400 text-xs uppercase tracking-widest">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA - Split Scroll Animation */}
                <div ref={ctaRef} className="mt-20 overflow-hidden">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-3xl md:text-5xl font-oswald font-bold uppercase overflow-hidden">
                        <motion.span
                            style={{ x: xLeft, opacity: ctaOpacity }}
                            className="flex items-center gap-2"
                        >
                            <span className="text-red-700">♦</span> EXPLORE OUR
                        </motion.span>

                        <motion.span
                            style={{ x: xRight, opacity: ctaOpacity }}
                            className="text-red-700"
                        >
                            SERVICES
                        </motion.span>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-4 text-gray-400 text-xs max-w-md mx-auto"
                    >
                        Discover our full range of professional services designed to meet your unique challenges and drive results.
                    </motion.p>
                </div>

            </div>
        </section>
    );
}
