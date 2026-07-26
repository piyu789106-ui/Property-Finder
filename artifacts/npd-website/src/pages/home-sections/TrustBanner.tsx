import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);
import { site } from '@/config/site';
import { Star, ShieldCheck, Clock } from 'lucide-react';

export function TrustBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ratingRef = useRef<HTMLSpanElement>(null);
  const [hasCounted, setHasCounted] = useState(false);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 85%',
      onEnter: () => {
        if (!hasCounted && ratingRef.current) {
          gsap.to(ratingRef.current, {
            innerHTML: site.rating,
            duration: 2,
            snap: { innerHTML: 0.1 },
            ease: "power2.out"
          });
          setHasCounted(true);
        }
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-20 md:py-32 w-full bg-background border-b border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-nowrap md:grid md:grid-cols-3 gap-6 overflow-x-auto pb-6 md:pb-0 snap-x snap-mandatory hide-scrollbar">
          
          {/* Card 1 */}
          <div className="snap-center shrink-0 w-[85vw] md:w-auto bg-card rounded-2xl p-8 border border-border flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-6">
              <Star className="w-8 h-8 text-accent fill-accent" />
            </div>
            <h3 className="font-display font-bold text-4xl text-foreground mb-2 flex items-end justify-center">
              <span ref={ratingRef}>0.0</span><span className="text-3xl">★</span>
            </h3>
            <p className="text-muted-foreground font-medium">{site.reviewCount} Genuine Google Reviews</p>
          </div>

          {/* Card 2 */}
          <div className="snap-center shrink-0 w-[85vw] md:w-auto bg-card rounded-2xl p-8 border border-border flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <ShieldCheck className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-2">RERA Registered</h3>
            <p className="text-muted-foreground font-medium">[/* TODO: client to supply RERA ID */]</p>
          </div>

          {/* Card 3 */}
          <div className="snap-center shrink-0 w-[85vw] md:w-auto bg-card rounded-2xl p-8 border border-border flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6">
              <Clock className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-2">{site.hours}</h3>
            <p className="text-muted-foreground font-medium">Always available on WhatsApp</p>
          </div>

        </div>
      </div>
    </section>
  );
}