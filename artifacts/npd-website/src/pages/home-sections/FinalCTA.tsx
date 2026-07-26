import { Button } from '@/components/ui/button';
import { whatsapp, contact } from '@/config/site';
import { MessageCircle, Phone } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-32 md:py-48 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-foreground/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center max-w-4xl">
        <h2 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl mb-10 leading-tight">
          Ready to Find Your Jaipur Property?
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button asChild size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 rounded-full h-16 px-10 text-xl font-bold shadow-lg">
            <a href={whatsapp.enquiryUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-6 h-6 mr-2" />
              Enquire on WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-full h-16 px-10 text-xl font-bold">
            <a href={`tel:${contact.phone}`}>
              <Phone className="w-6 h-6 mr-2" />
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}