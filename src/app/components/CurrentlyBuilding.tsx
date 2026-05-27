import React from "react";
import { motion } from "framer-motion";

const buildingProjects = [
  "GenAI Security Monitoring",
  "AI Agent Systems",
  "Cloud Deployment Pipelines",
  "Full Stack AI Dashboards",
  "Computer Vision Optimization",
  "CI/CD Automation",
];

export default function CurrentlyBuilding() {
  return (
    <section
      id="currently-building"
      className="py-20 bg-background text-foreground relative overflow-hidden"
    >
      {/* Animated background grid (reuses the same class) */}
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary">
          Currently Building
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {buildingProjects.map((title) => (
            <motion.div
              key={title}
              className="relative p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.04, boxShadow: "0 0 25px rgba(99,102,241,0.6)" }}
            >
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
              <h3 className="text-xl font-medium text-primary mb-2 z-10 relative">
                {title}
              </h3>
              <p className="text-sm text-slate-300 z-10 relative">
                Ongoing work pushing the boundaries of {title.toLowerCase()}.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
