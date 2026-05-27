import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

// Simple counter that animates from 0 to target number
const Counter = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      count: target,
      transition: { duration: 2, ease: "easeOut" },
    });
  }, [target, controls]);

  return (
    <motion.span
      animate={controls}
      initial={{ count: 0 }}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {"{{"} (controls as any).get()?.count?.toFixed(0) {"}}"}{suffix}
    </motion.span>
  );
};

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-20 bg-background text-foreground flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Animated background grid */}
      <div className="bg-grid absolute inset-0 -z-10" />

      <div className="max-w-5xl w-full px-4 md:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-primary">
          About Me
        </h2>
        <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12 text-center max-w-3xl mx-auto">
          I’m a Computer Science Engineering student specializing in Artificial Intelligence,
          Generative AI Security, Computer Vision, NLP‑driven applications, cloud technologies,
          and scalable software systems. I enjoy building intelligent systems that solve real‑world
          problems — from AI‑powered security monitoring to real‑time computer vision systems and
          cloud‑integrated applications. My work combines machine learning, backend engineering,
          DevOps workflows, and full stack development to deliver production‑ready solutions.
          <br /><br />
          17 Google Cloud badges and Gold League standing reflect my commitment to continuous,
          verified learning. I’m actively seeking opportunities where I can contribute, grow, and
          build impactful intelligent systems.
        </p>

        {/* Focus cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            "GenAI Security",
            "Software Engineering",
            "Cloud & DevOps",
            "Computer Vision",
            "NLP Systems",
            "Full Stack AI",
          ].map((title) => (
            <motion.div
              key={title}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center hover:scale-105 transition-transform"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="text-xl font-medium text-primary">{title}</h3>
            </motion.div>
          ))}
        </div>

        {/* Stats counters */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
          {[
            { label: "AI Projects", value: 10 },
            { label: "Detection Accuracy", value: 94, suffix: "%" },
            { label: "CNN Accuracy", value: 95, suffix: "%" },
            { label: "Google Badges", value: 17 },
            { label: "Certifications", value: 13 },
          ].map((item) => (
            <motion.div
              key={item.label}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-3xl font-bold text-primary mb-1">
                {/* Counter */}
                <Counter target={item.value} suffix={item.suffix ?? ""} />
              </div>
              <div className="text-sm text-slate-300">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
