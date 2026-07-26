import { Button } from '@/components/ui/button';
import { whatsapp } from '@/config/site';
import { MessageCircle } from 'lucide-react';

export function AboutFounder() {
  return (
    <section className="py-32 md:py-48 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/seed/indian-businessman-real-estate/800/1000")', filter: 'grayscale(0.3) contrast(1.1) saturate(0.85)' }} />
            {/* /* TODO: client to supply founder photo */ }
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply pointer-events-none" />
          </div>
          
          <div className="flex flex-col items-start max-w-2xl">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-8 leading-tight">
              Two Decades of Jaipur Property Expertise
            </h2>
            <div className="w-24 h-1 bg-primary mb-8 rounded-full" />
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Rooted in Jaipur's property market, National Property Dealer has spent years understanding the city's evolving landscape. We don't just facilitate transactions; we build long-term relationships based on trust, transparency, and deep local knowledge.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Whether you are looking for your family's next home in Tilak Nagar or a high-yield commercial investment in Vaishali Nagar, we guide you through every step — from valuation to final documentation.
            </p>
            
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 h-14 text-lg">
              <a href={whatsapp.enquiryUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat with the Founder
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}