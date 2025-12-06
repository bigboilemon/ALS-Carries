"use client";

import { motion } from "framer-motion";
import { Trophy, Users, Sword, Star } from "lucide-react";

const stats = [
    { label: "Total Clears", value: "1,000+" },
    { label: "Happy Clients", value: "500+" },
    { label: "Success Rate", value: "100%" },
    { label: "Years Experience", value: "2+" },
];

const units = [
    "Shiny Yuta (Evolved)",
    "Red Dragon Empress",
    "Gojo (Limitless)",
    "Sukuna (King of Curses)",
];

export default function AboutPage() {
    return (
        <div className="min-h-screen py-20">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">
                            Elite Players. <br />
                            <span className="text-primary">Professional Service.</span>
                        </h1>
                        <p className="text-lg text-muted-foreground mb-8">
                            We are a team of endgame Anime Last Stand players dedicated to helping you progress.
                            With top-tier units and optimized strategies, we clear content that others struggle with.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/10">
                                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative h-[400px] rounded-2xl bg-gradient-to-br from-primary/20 to-purple-900/20 border border-white/10 overflow-hidden flex items-center justify-center"
                    >
                        <div className="text-center p-8">
                            <Trophy className="w-20 h-20 text-primary mx-auto mb-6" />
                            <h3 className="text-2xl font-bold text-white mb-4">Our Arsenal</h3>
                            <div className="flex flex-wrap justify-center gap-2">
                                {units.map((unit, i) => (
                                    <span key={i} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm border border-primary/20">
                                        {unit}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
