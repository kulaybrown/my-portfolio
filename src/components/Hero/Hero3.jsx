import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';
import HeroShowcase from './HeroShowcase';

export default function Hero() {

  return (
    <section className="relative w-full py-12 md:py-20 lg:py-28 overflow-hidden text-[var(--text)] transition-colors duration-300">
      {/* Decorative Subtle Grid & Gradient Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.08),transparent)] pointer-events-none" />
      
      <div className="mx-auto w-[min(1400px,calc(100vw-3rem))] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Headline, Bio, Badges & CTAs */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Status Badge */}
          <div className="mt-5 md:mt-0 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--card-bg,rgba(255,255,255,0.05))] border border-[var(--line)] backdrop-blur-md text-xs font-medium text-[var(--text)] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Available for Remote, Onsite & Hybrid Roles</span>
            <span className="text-[var(--text2)] opacity-50">•</span>
            <span className="font-mono text-[var(--text2)]">10+ Yrs Experience</span>
          </div>

          {/* Main Typography */}
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Building <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-400 bg-clip-text text-transparent">scalable, high-performance</span> web applications.
            </h1>
            
            <p className="text-md md:text-lg text-[var(--text2)] font-normal leading-relaxed max-w-2xl">
              Hi, I'm <strong className="text-[var(--text)] font-semibold">Angelo Lagumbay</strong>—a Web Developer with over 10 years of experience turning complex user experience designs into robust, performant digital web products using React, Next.js, PHP, and modern CMS platforms.
            </p>
          </div>

          {/* Core Technical Stack Badges */}
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--text2)] font-semibold block">
              Core Stack & Expertise
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                'React', 
                'Next.js', 
                'TypeScript', 
                'Tailwind CSS', 
                'PHP', 
                'WordPress', 
                'Shopify', 
                'REST & GraphQL'
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-md border border-[var(--line)] bg-[var(--card-bg,rgba(0,0,0,0.02))] text-[var(--text)] text-xs font-mono font-medium transition-all hover:border-[var(--accent,rgba(59,130,246,0.5))] hover:scale-105"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore Featured Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="mailto:anelolag@gmail.com"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--line)] bg-white text-black font-medium text-sm hover:border-[var(--accent)] transition-colors"
            >
              <Mail className="w-4 h-4 text-dark group-hover:text-[var(--accent)] transition-colors" />
              <span className="group-hover:text-[var(--accent)] transition-colors">Get in Touch</span>
            </a>
          </div>

          {/* Metrics Bar */}
          <div className="pt-6 border-t border-[var(--line)] grid grid-cols-3 gap-4 max-w-lg">
            <div>
              <p className="text-2xl font-bold font-mono text-[var(--text)]">10+</p>
              <p className="text-xs text-[var(--text2)]">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-blue-500">30+</p>
              <p className="text-xs text-[var(--text2)]">Web Projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold font-mono text-indigo-500">99.9%</p>
              <p className="text-xs text-[var(--text2)]">Code Quality</p>
            </div>
          </div>

        </div>


        {/* Right Column: Featured project showcase */}
        <div className="relative lg:col-span-5 w-full">
          <HeroShowcase />
        </div>

      </div>
    </section>
  );
}