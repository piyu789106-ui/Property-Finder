import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { whatsapp } from '@/config/site';

export function QuickSearch() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    gsap.fromTo(containerRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: containerRef.current, start: 'top 90%' } }
    );
  }, { scope: containerRef });

  return (
    <section className="relative z-20 -mt-16 w-full px-4 md:px-6">
      <div ref={containerRef} className="max-w-5xl mx-auto bg-card rounded-2xl shadow-xl p-6 md:p-8 border border-border">
        <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-6">
          <div className="w-full flex-1">
            <Select>
              <SelectTrigger className="w-full h-12 text-base">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plot">Plot</SelectItem>
                <SelectItem value="flat">Flat</SelectItem>
                <SelectItem value="villa">Villa</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full flex-1">
            <Select>
              <SelectTrigger className="w-full h-12 text-base">
                <SelectValue placeholder="Action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="buy">Buy</SelectItem>
                <SelectItem value="sell">Sell</SelectItem>
                <SelectItem value="rent">Rent</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-full flex-1">
            <Select>
              <SelectTrigger className="w-full h-12 text-base">
                <SelectValue placeholder="Budget Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-50">Under ₹50 Lakh</SelectItem>
                <SelectItem value="50-100">₹50 Lakh - ₹1 Cr</SelectItem>
                <SelectItem value="100-200">₹1 Cr - ₹2 Cr</SelectItem>
                <SelectItem value="above-200">Above ₹2 Cr</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button 
            asChild
            size="lg" 
            className="w-full lg:w-auto h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            <a href={whatsapp.enquiryUrl("Hi, I am looking for properties matching my criteria.")} target="_blank" rel="noopener noreferrer">
              Send Enquiry
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}