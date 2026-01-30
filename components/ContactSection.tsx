"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function ContactSection() {
    return (
        <footer className="relative bg-black text-white py-24 overflow-hidden">

            {/* Red Curtain Background Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
                <div
                    className="absolute inset-0"
                    style={{
                        background: "repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(220, 38, 38, 0.1) 100px, rgba(220, 38, 38, 0.3) 150px, hover:rgba(220, 38, 38, 0.1) 200px)",
                        maskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)"
                    }}
                />
                {/* Spotlights */}
                <div className="absolute top-0 left-1/4 w-96 h-[800px] bg-red-900/20 blur-[100px] -translate-y-1/2 rounded-full" />
                <div className="absolute top-0 right-1/4 w-96 h-[800px] bg-red-900/20 blur-[100px] -translate-y-1/2 rounded-full" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        className="flex items-center justify-center gap-4 mb-4"
                    >
                        <span className="text-red-600 text-4xl">💪</span>
                        <h2 className="text-5xl md:text-7xl font-oswald font-bold uppercase">
                            JOIN OUR GYM<br />
                            <span className="text-red-700">BUILD FITNESS.</span>
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-lg mx-auto"
                    >
                        Ready for a change? Tour the gym, try a class, and see how easy it is to start your best routine. Fitness starts here!
                    </motion.p>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24 border-b border-white/10 pb-24">

                    {/* Left Column: Socials & Contact Info */}
                    <div className="md:col-span-4 space-y-8">
                        {/* Social Grid */}
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-3 gap-2"
                        >
                            {["Fb", "Ig", "X", "In", "Lb", "Tk"].map((icon, i) => (
                                <motion.a
                                    key={i}
                                    variants={fadeUp}
                                    href={icon === "Ig" ? "https://www.instagram.com/gymonemoshi/" : "#"}
                                    target={icon === "Ig" ? "_blank" : undefined}
                                    className="bg-neutral-900/80 p-4 flex items-center justify-center border border-white/5 hover:border-red-600 transition-colors cursor-pointer text-gray-400 hover:text-white"
                                >
                                    {icon}
                                </motion.a>
                            ))}
                        </motion.div>

                        {/* Contact Details */}
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-4 pt-8"
                        >
                            <motion.div variants={fadeUp} className="flex items-center gap-4 text-gray-300">
                                <span className="bg-red-700/20 p-2 rounded text-red-600">📞</span>
                                <span>00 (123) 456 867</span>
                            </motion.div>
                            <motion.div variants={fadeUp} className="flex items-center gap-4 text-gray-300">
                                <span className="bg-red-700/20 p-2 rounded text-red-600">✉️</span>
                                <span>example@domain.com</span>
                            </motion.div>
                            <motion.div variants={fadeUp} className="flex items-start gap-4 text-gray-300">
                                <span className="bg-red-700/20 p-2 rounded text-red-600 mt-1">📍</span>
                                <span className="text-sm leading-relaxed">
                                    First Floor, GAT no. 110, Sumedh building, <br />
                                    near City Pride School, Jadhav Wadi, Moshi, <br />
                                    chikhali, Pimpri-Chinchwad, Maharashtra 411062
                                </span>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-8 bg-black/40 p-1 rounded"
                    >
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-red-600 text-xs uppercase font-bold tracking-widest">Name *</label>
                                <input type="text" placeholder="John Doe" className="w-full bg-neutral-900 border border-white/10 p-3 text-white focus:border-red-600 focus:outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-red-600 text-xs uppercase font-bold tracking-widest">Email *</label>
                                <input type="email" placeholder="Your Email" className="w-full bg-neutral-900 border border-white/10 p-3 text-white focus:border-red-600 focus:outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-red-600 text-xs uppercase font-bold tracking-widest">Phone *</label>
                                <input type="tel" placeholder="00(123) 4567" className="w-full bg-neutral-900 border border-white/10 p-3 text-white focus:border-red-600 focus:outline-none transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-red-600 text-xs uppercase font-bold tracking-widest">Select Plan *</label>
                                <select className="w-full bg-neutral-900 border border-white/10 p-3 text-white focus:border-red-600 focus:outline-none transition-colors appearance-none">
                                    <option>Choose a plan</option>
                                    <option>Basic</option>
                                    <option>Premium</option>
                                </select>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-red-600 text-xs uppercase font-bold tracking-widest">Message *</label>
                                <textarea placeholder="Write your message" rows={4} className="w-full bg-neutral-900 border border-white/10 p-3 text-white focus:border-red-600 focus:outline-none transition-colors" />
                            </div>

                            <button className="bg-red-700 text-white font-oswald font-bold uppercase px-8 py-3 w-max hover:bg-red-800 transition-colors skew-x-[-10deg]">
                                SEND MESSAGE
                            </button>
                        </form>
                    </motion.div>
                </div>

                {/* Bottom Footer Links */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-4 gap-12"
                >
                    <motion.div variants={fadeUp} className="md:col-span-1">
                        <h4 className="text-white font-bold uppercase mb-6">Nav Links</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li>Home</li>
                            <li>About Us</li>
                            <li>Services</li>
                            <li>Contact Us</li>
                        </ul>
                    </motion.div>

                    {/* Replaced Utilities with Empty or spread othercols. User asked to "kadhun taak" (remove) Utilities. 
                        To keep grid balance, I'll just remove the col or leave a spacer if needed, but 4 cols grid suggests we might want to span others or just leave it.
                        User implies just remove content. I will remove the column.
                    */}

                    <motion.div variants={fadeUp} className="md:col-span-3"> {/* Expanded Subscribe to fill space */}
                        <h4 className="text-white font-bold uppercase mb-4 text-2xl">Subscribe to get updates!</h4>
                        <p className="text-gray-400 text-sm mb-6">Explore the real-world applications and ethical considerations of artificial intelligence.</p>
                        <div className="flex bg-neutral-900 border border-white/10 p-1 max-w-md">
                            <input type="email" placeholder="Your Email" className="bg-transparent flex-1 px-4 text-white focus:outline-none" />
                            <button className="bg-white/10 text-white px-6 py-2 uppercase font-bold hover:bg-red-700 transition-colors">Submit</button>
                        </div>
                    </motion.div>
                </motion.div>

                <div className="mt-16 pt-8 border-t border-white/10 flex justify-between text-xs text-gray-500">
                    <p>Dev-Jaisai</p>
                </div>

            </div>
        </footer>
    );
}
