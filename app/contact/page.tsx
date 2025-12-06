"use client";

import { motion } from "framer-motion";
import { MessageSquare, CreditCard, Gamepad2, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
    {
        icon: MessageSquare,
        title: "1. Join Discord",
        description: "Join our community server to start your order.",
    },
    {
        icon: CreditCard,
        title: "2. Open Ticket",
        description: "Create a ticket in the #orders channel and state your request.",
    },
    {
        icon: Gamepad2,
        title: "3. Pay & Play",
        description: "Complete payment and we'll start your carry immediately.",
    },
];

export default function ContactPage() {
    return (
        <div className="min-h-screen py-20">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">
                        Ready to Dominate?
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Booking a carry is simple. We use Discord to ensure secure communication and easy scheduling.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative p-8 rounded-2xl bg-card border border-white/10 text-center"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                                <step.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>

                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-white/20">
                                    <ArrowRight className="w-8 h-8" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <Link
                        href="https://discord.gg/placeholder" // Replace with actual invite
                        target="_blank"
                        className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        <MessageSquare className="w-6 h-6 mr-2" />
                        Join Discord Server
                    </Link>
                    <p className="mt-4 text-sm text-muted-foreground">
                        Instant access to ticket system and support
                    </p>
                </div>
            </div>
        </div>
    );
}
