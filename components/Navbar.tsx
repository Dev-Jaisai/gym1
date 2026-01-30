"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [active, setActive] = useState("HOME");

    // Simplified links per user request
    const links = ["HOME", "ABOUT US", "GALLERY", "CONTACT"];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-transparent text-white"
        >
            {/* Logo */}
            <div className="flex items-center gap-2">
                {/* Placeholder Logo Icon */}
                <div className="w-8 h-8 bg-red-600 rounded-sm skew-x-[-10deg]" />
                <span className="font-oswald font-bold text-2xl tracking-wide uppercase">GYM</span>
            </div>

            {/* Links */}
            <ul className="hidden md:flex items-center gap-8 font-oswald text-sm tracking-wider font-bold">
                {[
                    { name: "HOME", href: "#home" },
                    { name: "ABOUT US", href: "#about" },
                    { name: "GALLERY", href: "#gallery" },
                    { name: "CONTACT", href: "#contact" }
                ].map((link) => (
                    <li key={link.name} className="relative group cursor-pointer" onClick={() => setActive(link.name)}>
                        <a href={link.href} className={cn(
                            "px-3 py-1 transition-colors duration-300 block",
                            active === link.name ? "bg-red-700 text-white skew-x-[-10deg]" : "text-gray-300 hover:text-white"
                        )}>
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Right Actions - Minimal */}
            <div className="flex items-center gap-6">
            </div>
        </motion.nav>
    );
}
