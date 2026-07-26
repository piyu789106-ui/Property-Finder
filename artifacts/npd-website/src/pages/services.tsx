import { useState, useRef } from 'react';
import { services, whatsapp } from '@/config/site';
import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    contentRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === activeIndex) {
        gsap.to(el, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out' });
      } else {
        gsap.to(el, { height: 0, opacity: 0, duration: 0.5, ease: 'power3.out' });
      }
    });
  }, [activeIndex]);

  return (
    <main className="w-full pt-32 md:pt-40 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6 mb-16 text-center max-w-3xl">
        <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-6">Our Services</h1>
        <p className="text-xl text-muted-foreground">
          Comprehensive real estate solutions designed to protect your interests and maximize your value.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="w-full max-w-5xl mx-auto rounded-3xl overflow-hidden border border-border shadow-sm bg-card flex flex-col">
          {services.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div 
                key={idx} 
                className={`border-b border-border last:border-b-0 transition-colors duration-300 ${isActive ? 'bg-muted/50' : 'hover:bg-muted/30'}`}
              >
                <button
                  className="w-full text-left px-6 md:px-10 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 focus:outline-none"
                  onClick={() => setActiveIndex(isActive ? -1 : idx)}
                  aria-expanded={isActive}
                >
                  <div className="flex flex-col gap-2 flex-1">
                    <h2 className={`font-display font-bold text-2xl md:text-3xl transition-colors duration-300 ${isActive ? 'text-primary' : 'text-foreground'}`}>
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground font-medium">
                      {service.summary}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? 'border-primary bg-primary text-primary-foreground transform rotate-90' : 'border-border text-foreground'}`}>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </button>
                
                <div 
                  ref={el => contentRefs.current[idx] = el} 
                  className="overflow-hidden h-0 opacity-0"
                  aria-hidden={!isActive}
                >
                  <div className="px-6 md:px-10 pb-10 pt-2 flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-1">
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {service.detail}
                      </p>
                    </div>
                    <div className="shrink-0 w-full md:w-auto">
                      <Button asChild className="w-full md:w-auto bg-foreground hover:bg-foreground/90 text-background rounded-full px-8 h-14 text-lg">
                        <a href={whatsapp.enquiryUrl(`Hi, I would like to know more about your ${service.title} service.`)} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="w-5 h-5 mr-2" />
                          Enquire Service
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}