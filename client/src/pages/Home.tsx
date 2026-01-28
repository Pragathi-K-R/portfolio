import { NeonScene } from "@/components/3d/NeonScene";
import { GlitchText } from "@/components/ui/GlitchText";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Code, Zap, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';

export default function Home() {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20">
      <NeonScene />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-rajdhani font-bold tracking-widest text-xl mb-4">
              // SYSTEM.READY
            </h2>
            
            <h1 className="text-6xl md:text-8xl font-orbitron font-black mb-6 leading-tight">
              BUILDING THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
                DIGITAL
              </span> 
              <span className="text-primary text-glow ml-4">
                FUTURE
              </span>
            </h1>

            <div className="text-2xl md:text-3xl font-space text-gray-400 mb-10 h-20">
              I am a{' '}
              <span className="text-secondary font-bold">
                <Typewriter
                  words={['Creative Developer', 'UI/UX Designer', 'Tech Enthusiast', 'Cyberpunk']}
                  loop={0}
                  cursor
                  cursorStyle='_'
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/projects">
                <Button size="lg" className="bg-primary text-black font-bold font-orbitron hover:bg-primary/80 hover:scale-105 transition-all duration-300 border-none cursor-pointer">
                  VIEW_PROJECTS <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-primary/50 text-primary hover:bg-primary/10 hover:text-glow font-orbitron cursor-pointer">
                  CONTACT_ME
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 right-10 hidden md:block opacity-50">
        <div className="flex flex-col gap-4 text-right font-rajdhani text-xs text-gray-500">
          <p>LOC: 37.7749° N, 122.4194° W</p>
          <p>SYS: ONLINE</p>
          <p>VER: 2.0.25</p>
        </div>
      </div>
    </div>
  );
}
