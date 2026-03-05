// src/hooks/useHeroAnimation.ts
import { useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'

export function useHeroAnimation(): RefObject<HTMLElement | null> {
  const ref = useRef<HTMLElement | null>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([
        '[data-gsap="hero-tag"]',
        '[data-gsap="hero-title"]',
        '[data-gsap="hero-sub"]',
        '[data-gsap="hero-actions"]',
        '[data-gsap="hero-stats"]'
      ], {
        opacity: 0,
        y: 32,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        delay: 0.2
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return ref
}
