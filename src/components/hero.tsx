"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Container from "./container";

export default function Hero() {
  return (
    <div className="relative overflow-hidden border-b">
      <Container className="relative py-16">
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-sm text-neutral-600"
        >
          Data Analyst · Data Scientist · Data Engineer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          Grad Data Science student at UMD, building{" "}
          <span className="bg-gradient-to-r from-neutral-900 to-neutral-500 bg-clip-text text-transparent">
            data-driven products
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-700"
        >
          I’m a Master’s student in Data Science at the University of Maryland with 1+ year of industry
          experience as an Advanced Application Engineering Analyst at Accenture. I enjoy working
          end-to-end across data pipelines, analytics, and machine learning to turn messy data into
          reliable insights and systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="mt-7 flex flex-wrap gap-3"
        >
          <Link
            href="/stories"
            className="rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
          >
            View my work
          </Link>
          <Link
            href="/journey"
            className="rounded-2xl border px-5 py-3 text-sm font-medium text-neutral-900 shadow-sm transition hover:bg-neutral-50"
          >
            My journey
          </Link>
        </motion.div>
      </Container>
    </div>
  );
}