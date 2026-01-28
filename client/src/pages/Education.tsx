import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "BACHELOR_OF_COMPUTER_SCIENCE",
      school: "NEON_UNIVERSITY_OF_TECH",
      period: "2015 - 2019",
      achievements: ["Summa Cum Laude", "Head of AI Research Club", "1st Place Cyber-Hackathon"],
      color: "border-primary"
    },
    {
      degree: "MASTER_OF_INTERACTION_DESIGN",
      school: "VIRTUAL_DESIGN_INSTITUTE",
      period: "2019 - 2020",
      achievements: ["Top Design Award", "Published Research on VR Interfaces"],
      color: "border-secondary"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary">
          EDUCATION
        </h1>

        <div className="grid gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className={`bg-black/40 border-2 ${edu.color}/30 backdrop-blur-md hover:border-white/20 transition-all duration-500`}>
                <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-start">
                  <div className={`p-4 rounded-lg bg-black/50 border ${edu.color}/50`}>
                    <GraduationCap className="w-12 h-12 text-white" />
                  </div>
                  <div className="flex-grow">
                    <span className="font-rajdhani text-gray-500 font-bold tracking-widest uppercase">
                      {edu.period}
                    </span>
                    <h2 className="text-3xl font-orbitron text-white mt-1 mb-2">
                      {edu.degree}
                    </h2>
                    <h3 className="text-xl font-space text-gray-400 mb-6">
                      {edu.school}
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-primary font-orbitron text-sm">
                        <Award size={16} />
                        <span>ACHIEVEMENTS:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.achievements.map((ach) => (
                          <Badge key={ach} variant="outline" className="border-white/10 text-gray-400 font-space py-1 px-3">
                            {ach}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
