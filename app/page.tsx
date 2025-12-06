"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Clock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Shield,
    title: "100% Secure",
    description: "Your account safety is our priority. We use legitimate methods only.",
  },
  {
    icon: Zap,
    title: "Endgame Players",
    description: "Carries performed by top-tier players with meta units.",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Most orders are started within 15 minutes of booking.",
  },
];

const featuredServices = [
  {
    title: "Spiral Trial",
    description: "Complete the hardest trial for exclusive rewards.",
    price: "From $5/run",
    image: "bg-purple-900/20", // Placeholder for image
  },
  {
    title: "Stuffing Showdown",
    description: "Maximize your event currency farming.",
    price: "From $3/run",
    image: "bg-orange-900/20",
  },
  {
    title: "Re:Zero Survival",
    description: "Survive longer and earn more rewards.",
    price: "From $4/run",
    image: "bg-blue-900/20",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="container px-4 md:px-6 relative z-10 mx-auto">
          <div className="flex flex-col items-center text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 max-w-3xl"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                Dominate Anime Last Stand with <span className="text-primary">Pro Carries</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-[600px] mx-auto">
                Skip the grind. Get exclusive units, farm raids, and clear the hardest content with our endgame team.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-all shadow-[0_0_20px_-5px_var(--color-primary)] hover:shadow-[0_0_30px_-5px_var(--color-primary)]"
              >
                View Services <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium border border-white/10 transition-colors"
              >
                Join Discord
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/5 border-y border-white/5">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 transition-colors"
              >
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white">Popular Services</h2>
            <p className="text-muted-foreground max-w-[600px]">
              Our most requested carries. Book now to secure your spot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card hover:border-primary/50 transition-all"
              >
                <div className={cn("h-48 w-full", service.image)} />
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-lg font-semibold text-white">{service.price}</span>
                    <Link
                      href="/services"
                      className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1"
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-white/10 hover:bg-white/5 text-white font-medium transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
