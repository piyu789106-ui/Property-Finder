import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);
import { listings, whatsapp, contact } from '@/config/site';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';

export function FeaturedListings() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(card,
        { scale: 0.8, opacity: 0 },
        { 
          scale: 1, 
          opacity: 1, 
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );

      gsap.to(card, {
        opacity: 0.2,
        scrollTrigger: {
          trigger: card,
          start: 'top 10%',
          end: 'bottom top',
          scrub: true,
        }
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 md:py-48 bg-muted border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              Featured Properties
            </h2>
            <p className="text-xl text-muted-foreground">
              Handpicked opportunities across Jaipur's most sought-after localities.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Link href="/properties">View All Properties</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 grid-flow-dense gap-6 md:gap-8">
          {listings.slice(0, 4).map((listing, i) => (
            <div 
              key={listing.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border flex flex-col hover-elevate shadow-sm transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out group-hover:scale-105 group-hover:filter-none"
                  style={{ 
                    backgroundImage: `url("${listing.image}")`,
                    filter: 'grayscale(0.3) contrast(1.1) saturate(0.85)'
                  }}
                />
                <div className="absolute inset-0 bg-primary/15 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0 pointer-events-none" />
                
                {/* Tags */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="bg-background/95 backdrop-blur text-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                    {listing.type}
                  </span>
                  <span className="bg-primary/95 backdrop-blur text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                    For {listing.action}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="font-display font-bold text-2xl text-foreground line-clamp-2 leading-tight">
                    {listing.title}
                  </h3>
                  <span className="font-display font-bold text-2xl text-primary whitespace-nowrap">
                    {listing.price}
                  </span>
                </div>
                
                <div className="flex items-center text-muted-foreground mb-6">
                  <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="truncate">{listing.location}</span>
                </div>

                <div className="flex flex-wrap gap-4 mb-8 text-sm font-medium">
                  {listing.bhk && (
                    <div className="bg-muted px-4 py-2 rounded-lg text-foreground">{listing.bhk}</div>
                  )}
                  {listing.area && (
                    <div className="bg-muted px-4 py-2 rounded-lg text-foreground">{listing.area}</div>
                  )}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-4">
                  <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-12">
                    <a href={whatsapp.enquiryUrl(`Hi, I am interested in "${listing.title}" (${listing.id}).`)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full border-border text-foreground hover:bg-muted rounded-full h-12">
                    <a href={`tel:${contact.phone}`}>
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}