import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Button } from '@/components/ui/button';
import { whatsapp, contact } from '@/config/site';
import { MessageCircle, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Subtle Parallax
    gsap.to(imageRef.current, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Staggered text reveal
    gsap.fromTo(
      textRefs.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-[90svh] min-h-[600px] flex items-center justify-center overflow-hidden bg-foreground">
      {/* Background Image with Parallax & Grayscale/Terracotta overlay */}
      <div 
        ref={imageRef} 
        className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://picsum.photos/seed/jaipur-heritage-property-exterior/1920/1080")',
          filter: 'grayscale(0.3) contrast(1.1) saturate(0.85)'
        }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-primary/15 mix-blend-multiply pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-foreground/40 via-foreground/70 to-foreground/90 pointer-events-none" />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <h1 
          ref={(el) => { if (el) textRefs.current[0] = el; }}
          className="max-w-6xl font-display font-bold text-primary-foreground leading-[1.1] mb-8"
          style={{ fontSize: 'clamp(3rem, 5vw, 5.5rem)' }}
        >
          Find Your Next Property in Jaipur — Trusted by 150+ Local Families
        </h1>
        
        <div ref={(el) => { if (el) textRefs.current[1] = el; }} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Button asChild size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg rounded-full">
            <a href={whatsapp.enquiryUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              Enquire on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary h-14 px-8 text-lg rounded-full">
            <a href={`tel:${contact.phone}`}>
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}