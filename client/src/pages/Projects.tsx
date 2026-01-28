import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "NEON_DASHBOARD",
      desc: "A futuristic analytics dashboard for crypto assets.",
      tags: ["React", "Three.js", "Tailwind"],
      color: "border-primary"
    },
    {
      id: 2,
      title: "CYBER_COMMERCE",
      desc: "E-commerce platform with immersive 3D product previews.",
      tags: ["Next.js", "Stripe", "WebGL"],
      color: "border-secondary"
    },
    {
      id: 3,
      title: "AI_NEXUS",
      desc: "Generative AI art gallery with infinite scroll.",
      tags: ["OpenAI", "React Query", "Framer Motion"],
      color: "border-accent"
    },
    {
      id: 4,
      title: "VOID_CHAT",
      desc: "Encrypted messaging app with self-destructing messages.",
      tags: ["Socket.io", "Node.js", "Redis"],
      color: "border-primary"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
          PROJECTS
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-xl border ${project.color}/30 bg-black/40 hover:bg-black/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_-5px_rgba(var(--primary),0.3)]`}
            >
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
                {/* Abstract Project Thumbnail Placeholder */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-orbitron text-4xl font-bold opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 text-white">
                    {project.title.substring(0, 2)}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-orbitron text-white mb-2 group-hover:text-glow transition-all">
                  {project.title}
                </h3>
                <p className="text-gray-400 font-space mb-4">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="border-white/20 text-gray-300">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Hover effect glow */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/10 rounded-xl transition-all duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
