import React from "react";
import { motion } from "framer-motion";
// Import icons from react-icons (using popular sets)
import { SiPython, SiJava, SiJavascript, SiKotlin, SiTensorflow, SiPytorch, SiOpencv, SiYolo, SiNvidia, SiHuggingface, SiFastapi, SiSpring, SiNodeDotJs, SiMongodb, SiMysql, SiAwsamplify, SiGooglecloud, SiDocker, SiKubernetes, SiJenkins, SiGithubactions, SiJira, SiGit, SiLinux, SiFirebase, SiPostman } from "react-icons/si";

const skillCategories = {
  Languages: [
    { name: "Python", icon: <SiPython className="text-3xl" /> },
    { name: "Java", icon: <SiJava className="text-3xl" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-3xl" /> },
    { name: "Kotlin", icon: <SiKotlin className="text-3xl" /> },
  ],
  "AI / ML": [
    { name: "NLP", icon: <SiTensorflow className="text-3xl" /> },
    { name: "Deep Learning", icon: <SiPytorch className="text-3xl" /> },
    { name: "Computer Vision", icon: <SiOpencv className="text-3xl" /> },
    { name: "YOLO", icon: <SiYolo className="text-3xl" /> },
    { name: "CNN", icon: <SiNvidia className="text-3xl" /> },
    { name: "Hugging Face", icon: <SiHuggingface className="text-3xl" /> },
    { name: "Transformers", icon: <SiTensorflow className="text-3xl" /> },
    { name: "BERT", icon: <SiTensorflow className="text-3xl" /> },
    { name: "Generative AI", icon: <SiTensorflow className="text-3xl" /> },
  ],
  Frontend: [
    { name: "React", icon: <SiReact className="text-3xl" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-3xl" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-3xl" /> },
  ],
  Backend: [
    { name: "FastAPI", icon: <SiFastapi className="text-3xl" /> },
    { name: "Spring Boot", icon: <SiSpring className="text-3xl" /> },
    { name: "Node.js", icon: <SiNodeDotJs className="text-3xl" /> },
    { name: "REST APIs", icon: <SiApi className="text-3xl" /> },
  ],
  "Cloud & DevOps": [
    { name: "AWS", icon: <SiAwsamplify className="text-3xl" /> },
    { name: "Google Cloud", icon: <SiGooglecloud className="text-3xl" /> },
    { name: "Docker", icon: <SiDocker className="text-3xl" /> },
    { name: "Kubernetes", icon: <SiKubernetes className="text-3xl" /> },
    { name: "Jenkins", icon: <SiJenkins className="text-3xl" /> },
    { name: "GitHub Actions", icon: <SiGithubactions className="text-3xl" /> },
    { name: "CI/CD", icon: <SiJenkins className="text-3xl" /> },
    { name: "Vercel", icon: <SiVercel className="text-3xl" /> },
  ],
  Databases: [
    { name: "MongoDB", icon: <SiMongodb className="text-3xl" /> },
    { name: "MySQL", icon: <SiMysql className="text-3xl" /> },
  ],
  Tools: [
    { name: "Git", icon: <SiGit className="text-3xl" /> },
    { name: "Linux", icon: <SiLinux className="text-3xl" /> },
    { name: "Firebase", icon: <SiFirebase className="text-3xl" /> },
    { name: "Postman", icon: <SiPostman className="text-3xl" /> },
  ],
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-background text-foreground relative overflow-hidden">
      {/* animated grid background */}
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary">Skills</h2>
        {Object.entries(skillCategories).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h3 className="text-2xl font-semibold text-primary mb-6 text-center md:text-left">{category}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {items.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="flex flex-col items-center p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:shadow-xl transition-shadow"
                  whileHover={{ scale: 1.06, boxShadow: "0 0 20px rgba(99,102,241,0.6)" }}
                >
                  {skill.icon}
                  <span className="mt-2 text-sm text-slate-300">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
