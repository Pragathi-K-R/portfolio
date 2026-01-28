import { motion } from "framer-motion";

export default function Experience() {
  const jobs = [
    {
      role: "SENIOR FRONTEND ENGINEER",
      company: "TECH_CORP_GLOBAL",
      period: "2023 - PRESENT",
      desc: "Leading the UI/UX redesign of the flagship product. Implemented micro-frontends architecture."
    },
    {
      role: "FULL STACK DEVELOPER",
      company: "STARTUP_X",
      period: "2021 - 2023",
      desc: "Built MVP from scratch using React and Node.js. Scaled user base to 100k+."
    },
    {
      role: "JUNIOR DEVELOPER",
      company: "DIGITAL_AGENCY",
      period: "2019 - 2021",
      desc: "Developed responsive websites for various clients. Mastered CSS animations and GSAP."
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
          EXPERIENCE
        </h1>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-10 space-y-16">
          {jobs.map((job, index) => (
            <motion.div 
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-16"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-black border-2 border-accent shadow-[0_0_10px_rgba(0,255,255,0.5)]"></div>
              
              <div className="bg-white/5 p-6 rounded-lg border border-white/5 hover:border-accent/50 transition-colors group">
                <span className="font-rajdhani text-accent font-bold tracking-wider text-sm mb-2 block">
                  {job.period}
                </span>
                <h3 className="text-2xl md:text-3xl font-orbitron text-white mb-1 group-hover:text-glow-cyan transition-all">
                  {job.role}
                </h3>
                <h4 className="text-xl font-space text-gray-500 mb-4">
                  @ {job.company}
                </h4>
                <p className="text-gray-400 font-space leading-relaxed max-w-2xl">
                  {job.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
