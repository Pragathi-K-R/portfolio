export function Footer() {
  return (
    <footer className="w-full py-8 bg-black border-t border-white/5 mt-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="font-rajdhani text-gray-500 text-sm">
            © 2026 NEON.DEV // ALL RIGHTS RESERVED
          </p>
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="text-gray-500 hover:text-primary transition-colors font-mono text-sm">[GITHUB]</a>
          <a href="#" className="text-gray-500 hover:text-secondary transition-colors font-mono text-sm">[TWITTER]</a>
          <a href="#" className="text-gray-500 hover:text-accent transition-colors font-mono text-sm">[LINKEDIN]</a>
        </div>
      </div>
    </footer>
  );
}
