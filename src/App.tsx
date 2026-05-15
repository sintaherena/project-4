import { motion } from "motion/react";
import { 
  Zap, 
  BarChart3, 
  Shield, 
  Globe, 
  ArrowRight, 
  ChevronRight, 
  Cpu, 
  Database,
  Menu,
  X
} from "lucide-react";
import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-4 bg-navy/80 backdrop-blur-md border-b border-white/5" : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-cyan rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-navy rounded-sm rotate-45"></div>
          </div>
          <span className="text-xl font-heading font-bold tracking-widest uppercase">LUMINA<span className="text-cyan">AI</span></span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate">
          <a href="#features" className="hover:text-cyan transition-colors">Features</a>
          <a href="#analytics" className="hover:text-cyan transition-colors">Analytics</a>
          <a href="#security" className="hover:text-cyan transition-colors">Security</a>
          <a href="#pricing" className="hover:text-cyan transition-colors">Pricing</a>
          <button className="px-6 py-2 border border-white/10 rounded-full hover:bg-white/5 transition-all">
            Log In
          </button>
          <button className="px-6 py-2 bg-cyan text-navy font-bold rounded-full hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-navy border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
        >
          <a href="#features" className="text-slate hover:text-cyan py-2 border-b border-white/5">Features</a>
          <a href="#analytics" className="text-slate hover:text-cyan py-2 border-b border-white/5">Analytics</a>
          <a href="#security" className="text-slate hover:text-cyan py-2 border-b border-white/5">Security</a>
          <button className="w-full py-3 bg-cyan text-navy font-bold rounded-xl mt-2">Get Started</button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden mesh-gradient">
      <div className="section-container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold tracking-widest uppercase mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan"></span>
            </span>
            Next-Gen Data Engine
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-6">
            Precision Intelligence for <br/><span className="text-gradient">SaaS Frontiers.</span>
          </h1>
          <p className="text-xl text-slate mb-10 max-w-lg leading-relaxed">
            Deploy institutional-grade data analytics across your entire stack. Transform raw signals into actionable foresight with 99.9% accuracy.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center gap-2">
              Start Building Free <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 border border-white/10 rounded-xl font-bold hover:bg-white/5 transition-all text-white">
              Watch Demo
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-6 text-slate/60 grayscale contrast-125">
            <div className="text-sm font-bold tracking-tighter uppercase">Trusted by</div>
            <div className="flex gap-8 items-center">
              <span className="text-xl font-black">VELOX</span>
              <span className="text-xl font-black tracking-widest">AETHER</span>
              <span className="text-xl font-black italic">ORBIT</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-cyan/20 blur-[100px] rounded-full"></div>
          <div className="relative glass-card p-4 lg:aspect-square flex items-center justify-center overflow-hidden border-white/20">
            {/* Visualizer Mockup */}
            <div className="w-full h-full bg-[#12161F] rounded-xl border border-white/10 p-6 flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="px-3 py-1 rounded bg-white/5 text-[10px] font-mono text-cyan tracking-widest">REALTIME_V3</div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-24 bg-white/5 rounded-lg border border-white/5 p-3">
                    <div className="w-8 h-1 bg-cyan/30 rounded-full mb-2"></div>
                    <div className="text-2xl font-bold font-heading">{84 + i}%</div>
                  </div>
                ))}
              </div>
              
              <div className="flex-1 bg-white/5 rounded-lg border border-white/5 relative overflow-hidden flex items-end px-2 gap-1 pb-2">
                {[40, 70, 45, 90, 65, 80, 55, 95, 30, 85, 60].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                    className="flex-1 bg-cyan/20 border-t border-cyan/40 rounded-t-sm"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Stats Section inspired by design theme */}
      <div className="section-container !py-12 border-t border-white/5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Data Processed", val: "12.4", unit: "PB" },
            { label: "Prediction Accuracy", val: "98.4", unit: "%" },
            { label: "Global Latency", val: "< 14", unit: "MS" },
            { label: "Active Clusters", val: "2,400", unit: "+" }
          ].map((stat, i) => (
            <div key={i} className="glass-card-muted p-6 transition-all hover:border-cyan/30 group">
              <div className="text-slate text-[10px] font-bold uppercase tracking-widest mb-2 group-hover:text-cyan transition-colors">{stat.label}</div>
              <div className="text-2xl font-bold">{stat.val} <span className="text-cyan">{stat.unit}</span></div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-cyan/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full"></div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: any) => (
  <motion.div 
    whileHover={{ y: -5, borderColor: "rgba(0, 240, 255, 0.3)" }}
    className="glass-card p-8 group transition-all duration-300"
  >
    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan/10 transition-colors">
      <Icon className="w-6 h-6 text-cyan" />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate leading-relaxed">{description}</p>
  </motion.div>
);

const Features = () => {
  const items = [
    { icon: BarChart3, title: "Neural Analytics", description: "Deep-learning models that identify micro-conversions and churn signals before they happen." },
    { icon: Cpu, title: "Edge Processing", description: "Sub-millisecond data aggregation directly from global user interaction nodes." },
    { icon: Database, title: "Elastic Storage", description: "Proprietary vector database optimized for high-dimensional SaaS metadata storage." },
    { icon: Shield, title: "Quantum Security", description: "End-to-end encrypted tunnels for every data pipe with automated audit logging." },
    { icon: Globe, title: "Universal Sync", description: "Seamless data orchestration across multi-cloud and on-premise infrastructure." },
    { icon: Zap, title: "Instant Triggers", description: "Low-code webhook engine to automate growth experiments based on live behavior." },
  ];

  return (
    <section id="features" className="bg-navy relative border-y border-white/5">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">Built for the <span className="text-cyan">High-Performance</span> Web.</h2>
          <p className="text-lg text-slate">Lumina provides the infrastructure for companies that demand more than just standard metrics.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <FeatureCard 
              key={index} 
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section className="bg-navy overflow-hidden">
      <div className="section-container grid lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="absolute -inset-10 bg-cyan/5 blur-[80px] rounded-full"></div>
          <div className="relative space-y-4">
            <div className="glass-card p-6 border-cyan/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_cyan]"></div>
                <div className="text-xs font-mono text-slate tracking-widest uppercase">Anomaly Detected</div>
              </div>
              <div className="text-2xl font-heading font-bold">Checkout latency +12%</div>
              <p className="text-sm text-slate mt-2">Triggering recovery protocol in Tokyo-1 region</p>
            </div>
            
            <div className="glass-card p-6 translate-x-12 opacity-80 scale-95 border-white/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_green]"></div>
                <div className="text-xs font-mono text-slate tracking-widest uppercase">System Healthy</div>
              </div>
              <div className="text-2xl font-heading font-bold">1.2M events/sec</div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-8 leading-tight">
            Intelligence that <span className="text-cyan italic underline underline-offset-8">moves</span> with you.
          </h2>
          <div className="space-y-8">
            {[
              { t: "Automated Insights", d: "No more dashboards. We send logic directly to your communication apps." },
              { t: "Predictive Scaling", d: "Anticipate traffic surges with 99% accuracy using historical cohort analysis." },
              { t: "One-Click Deploy", d: "Integrate with Segment, Stripe, and AWS in under 30 seconds." }
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan text-xs font-bold">
                  0{i + 1}
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">{item.t}</h4>
                  <p className="text-slate leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-12 flex items-center gap-2 text-cyan font-bold hover:gap-4 transition-all">
            Explore Documentation <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="relative py-24 overflow-hidden border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="glass-card p-12 lg:p-20 text-center border-cyan/20">
          <h2 className="text-4xl lg:text-6xl font-extrabold mb-8">Ready to evolve?</h2>
          <p className="text-xl text-slate mb-10">Join 500+ high-growth companies pushing the boundaries of data.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="btn-primary">Claim Free Access</button>
            <button className="px-8 py-4 border border-white/10 rounded-xl font-bold hover:bg-white/5 transition-all">
              Talk to an Architect
            </button>
          </div>
          <p className="mt-8 text-xs text-slate/50 font-mono tracking-widest uppercase">No credit card required • GDPR Compliant</p>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan/30 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500/20 blur-[150px] rounded-full animate-pulse delay-700"></div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-navy border-t border-white/5 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="text-cyan w-6 h-6 fill-current" />
            <span className="text-2xl font-heading font-bold tracking-tight">LUMINA AI</span>
          </div>
          <p className="text-slate max-w-sm mb-6">
            The intelligent data foundation for the next generation of SaaS. Building the future of real-time insights for world-class product teams.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-slate text-sm">
            <li><a href="#" className="hover:text-cyan transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Integrations</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Enterprise</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Pricing</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-slate text-sm">
            <li><a href="#" className="hover:text-cyan transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">API Reference</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Guides</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Blog</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-slate text-sm">
            <li><a href="#" className="hover:text-cyan transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Terms</a></li>
            <li><a href="#" className="hover:text-cyan transition-colors">Privacy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 text-slate/40 text-xs font-mono uppercase tracking-widest gap-4">
        <div>© 2026 Lumina AI Inc. All rights reserved.</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-cyan">Twitter</a>
          <a href="#" className="hover:text-cyan">LinkedIn</a>
          <a href="#" className="hover:text-cyan">GitHub</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen relative selection:bg-cyan selection:text-navy">
      <Navbar />
      <Hero />
      <Features />
      <Experience />
      <CTASection />
      <Footer />
      
      {/* Global Grainy Overlay for texture */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </div>
  );
}
