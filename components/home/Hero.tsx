"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Features from "./Features";

export default function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">

        {/* Background Glow */}
        <div className="absolute h-[600px] w-[600px] rounded-full bg-cyan-500/20 blur-[150px]" />

        <div className="relative z-10 max-w-6xl px-6 text-center">

          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm"
          >
            🚀 Next Generation AI Platform
          </motion.p>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl font-extrabold leading-tight md:text-8xl"
          >
            Neuro
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              AI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mx-auto mt-8 max-w-2xl text-lg text-gray-400"
          >
            One AI platform for Chat, Images, Videos, Voice, Coding,
            Documents and Productivity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-col justify-center gap-5 sm:flex-row"
          >
            <button className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold transition hover:bg-cyan-400">
              Get Started
            </button>

            <button className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-8 py-4 transition hover:bg-white/10">
              Explore
              <ArrowRight size={18} />
            </button>
          </motion.div>

        </div>
      </section>

      {/* Features Section */}
      <Features />
    </>
  );
}