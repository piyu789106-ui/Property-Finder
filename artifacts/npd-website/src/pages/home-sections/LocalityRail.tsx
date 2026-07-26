import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { localities, whatsapp } from '@/config/site';
gsap.registerPlugin(ScrollTrigger);
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function LocalityRail() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    // Only pin on desktop
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: leftColRef.current,
        pinSpacing: false,
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 md:py-48 bg-foreground text-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 relative">
          
          {/* Pinned Left Column (Desktop) */}
          <div ref={leftColRef} className="lg:w-1/3 lg:h-[100vh] lg:sticky lg:top-0 flex flex-col justify-center">
            <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-6 leading-tight">
              Prime Localities We Serve
            </h2>
            <div className="w-24 h-1 bg-accent mb-8 rounded-full" />
            <p className="text-xl text-background/80 mb-10">
              Deep local expertise across Jaipur's most promising residential and commercial hubs.
            </p>
          </div>

          {/* Scrolling Right Column */}
          <div ref={rightColRef} className="lg:w-2/3 lg:min-h-[200vh] flex flex-col gap-6 md:gap-8 lg:py-[20vh]">
            <div className="flex overflow-x-auto lg:overflow-visible lg:flex-col gap-6 pb-8 lg:pb-0 snap-x snap-mandatory lg:snap-none hide-scrollbar">
              {localities.map((locality, i) => (
                <div 
                  key={locality}
                  className="snap-center shrink-0 w-[85vw] md:w-[60vw] lg:w-full bg-background/10 backdrop-blur border border-border/20 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 group hover:bg-background/15 transition-colors"
                >
                  <div>
                    <h3 className="font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-2">{locality}</h3>
                    <p className="text-background/70 font-medium">Residential & Commercial</p>
                  </div>
                  <Button asChild variant="outline" className="w-full lg:w-auto rounded-full border-accent text-accent hover:bg-accent hover:text-accent-foreground h-14 px-8 shrink-0">
                    <a href={whatsapp.enquiryUrl(`Hi, I am looking for properties in ${locality}.`)} target="_blank" rel="noopener noreferrer">
                      View Properties <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}