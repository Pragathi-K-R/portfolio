import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
          ABOUT_ME
        </h1>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-secondary rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-square rounded-lg overflow-hidden border border-white/10 bg-black">
              <img
                src="/assets/profile-about.png"
                alt="Profile"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>

              <div className="absolute bottom-6 left-6">
                <h3 className="text-3xl font-orbitron text-white text-glow">PRAGATHI RAM</h3>
                <p className="text-primary font-rajdhani font-bold tracking-widest text-lg">FULL STACK DEVELOPER</p>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <Card className="bg-black/50 border-primary/20 backdrop-blur-sm">
              <CardContent className="p-8">
                <p className="text-xl font-space text-gray-300 leading-relaxed mb-6">
                  I’m a passionate Full Stack Developer with strong foundations in Python, C, and Data Structures & Algorithms. I enjoy solving complex problems and building efficient, scalable, and user-focused applications.
                </p>
                <p className="text-xl font-space text-gray-300 leading-relaxed">
                  My goal is to create reliable digital solutions that combine clean code, performance, and great user experience.
                </p>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-2xl font-orbitron text-white">CORE_STATS</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "CREATIVITY", val: "95%" },
                  { label: "LOGIC", val: "90%" },
                  { label: "COFFEE", val: "100%" },
                  { label: "SLEEP", val: "404 Not Found" }
                ].map((stat, i) => (
                  <div key={i} className="border border-white/10 p-4 rounded bg-white/5 hover:border-primary/50 transition-colors">
                    <p className="text-xs text-gray-500 font-rajdhani mb-1">{stat.label}</p>
                    <p className="text-xl font-orbitron text-secondary">{stat.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
