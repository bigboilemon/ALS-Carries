"use client";

import { motion } from "framer-motion";
import { Check, Clock, Shield, Star, Zap } from "lucide-react";
import Link from "next/link";

const categories = [
    {
        id: "trials",
        title: "Trials",
        description: "Conquer the hardest challenges for exclusive rewards.",
        services: [
            {
                title: "Spiral Trial",
                price: "$5",
                unit: "per run",
                features: ["Guaranteed Clear", "All Rewards", "Fast Completion"],
            },
            {
                title: "Godly Trials (Full)",
                price: "$25",
                unit: "full carry",
                features: ["Complete Clear", "Exclusive Units", "Title Unlocks"],
            },
        ],
    },
    {
        id: "events",
        title: "Events",
        description: "Limited-time event farming and clears.",
        services: [
            {
                title: "Stuffing Showdown",
                price: "$3",
                unit: "per run",
                features: ["Max Currency", "Event Units", "Leaderboard Push"],
            },
            {
                title: "Re:Zero Survival",
                price: "$4",
                unit: "per run",
                features: ["Wave 100+ Reach", "Secret Unit Chance", "XP Farming"],
            },
        ],
    },
    {
        id: "farming",
        title: "Farming",
        description: "Time-based farming for resources and units.",
        services: [
            {
                title: "Raid Farming",
                price: "$10",
                unit: "per hour",
                features: ["Any Raid", "Token Farming", "Unit Drops"],
            },
            {
                title: "Portal Farming",
                price: "$15",
                unit: "per hour",
                features: ["Tier 5 Portals", "Secret Portal Chance", "Yuta/Gojo Farming"],
            },
        ],
    },
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen py-20">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center text-center mb-16 space-y-4">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
                        Our Services
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-[700px]">
                        Choose from our wide range of carry services. Whether you need a specific unit, resources, or a difficult clear, we've got you covered.
                    </p>
                </div>

                <div className="space-y-20">
                    {categories.map((category, categoryIndex) => (
                        <div key={category.id} className="space-y-8">
                            <div className="border-b border-white/10 pb-4">
                                <h2 className="text-3xl font-bold text-white">{category.title}</h2>
                                <p className="text-muted-foreground">{category.description}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {category.services.map((service, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="relative p-6 rounded-2xl bg-card border border-white/10 hover:border-primary/50 transition-all group"
                                    >
                                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                            <Zap className="w-12 h-12 text-primary" />
                                        </div>

                                        <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                                        <div className="flex items-baseline gap-1 mb-6">
                                            <span className="text-3xl font-bold text-primary">{service.price}</span>
                                            <span className="text-muted-foreground">/ {service.unit}</span>
                                        </div>

                                        <ul className="space-y-3 mb-8">
                                            {service.features.map((feature, i) => (
                                                <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Check className="w-4 h-4 text-primary" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>

                                        <Link
                                            href="/contact"
                                            className="block w-full py-3 text-center rounded-lg bg-white/5 hover:bg-primary hover:text-white border border-white/10 hover:border-primary transition-all font-medium"
                                        >
                                            Book Now
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
