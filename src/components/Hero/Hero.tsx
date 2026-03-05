// src/components/Hero/Hero.tsx
// src/components/Hero/Hero.tsx
import type { FC } from 'react'
import { personal } from '../../data/personal'
import { useHeroAnimation } from '../../hooks/useHeroAnimation'
import { Github, Linkedin, Mail } from 'lucide-react'

const Hero: FC = () => {
  const heroRef = useHeroAnimation()

  return (
    <section 
      ref={heroRef} 
      className="pt-32 pb-24 px-10 max-w-5xl mx-auto flex flex-col items-center text-center md:items-start md:text-left" 
      id="hero"
    >
      {/* Section Label / Tag */}
      <div 
        data-gsap="hero-tag" 
        className="text-[11px] font-semibold tracking-[0.18em] uppercase text-red flex items-center gap-2 mb-6"
      >
        <span className="w-8 h-[1px] bg-red"></span>
        {personal.status}
      </div>

      {/* Hero Title */}
      <h1 
        data-gsap="hero-title" 
        className="font-serif text-5xl md:text-7xl text-black leading-tight mb-6"
      >
        Hi, I'm {personal.name}. <br />
        <span className="text-gray-500">{personal.role}</span>
      </h1>

      {/* Hero Subtitle / Bio */}
      <p 
        data-gsap="hero-sub" 
        className="text-lg md:text-xl text-gray-700 leading-relaxed font-light max-w-2xl mb-10"
      >
        {personal.bio[0]} Based in {personal.location}.
      </p>

      {/* Hero Actions */}
      <div 
        data-gsap="hero-actions" 
        className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-16"
      >
        <a 
          href="#contact" 
          className="bg-red hover:bg-red-light text-white font-semibold px-8 py-4 rounded-lg transition-colors"
        >
          Let's talk
        </a>
        <div className="flex items-center gap-4 ml-2">
          <a 
            href={personal.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 border border-gray-300 rounded-full hover:border-black transition-colors text-gray-700 hover:text-black"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a 
            href={personal.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 border border-gray-300 rounded-full hover:border-black transition-colors text-gray-700 hover:text-black"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a 
            href={`mailto:${personal.email}`} 
            className="p-3 border border-gray-300 rounded-full hover:border-black transition-colors text-gray-700 hover:text-black"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      {/* Hero Stats */}
      <div 
        data-gsap="hero-stats" 
        className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16 border-t border-gray-300 pt-12 w-full"
      >
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">GPA</span>
          <span className="text-2xl font-serif text-black">{personal.gpa}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Education</span>
          <span className="text-base font-medium text-black line-clamp-1">{personal.school}</span>
        </div>
        <div className="flex flex-col gap-1 col-span-2 sm:col-span-1">
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Current</span>
          <span className="text-base font-medium text-black">{personal.year}</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
