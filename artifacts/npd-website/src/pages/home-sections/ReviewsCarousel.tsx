import { reviews } from '@/config/site';
import { Star } from 'lucide-react';
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export function ReviewsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // A simple CSS animation approach for the marquee is more robust than GSAP ticker here
    // We'll use tailwind classes with custom animation in CSS, or simple inline styles if needed.
    // Let's rely on standard infinite scrolling techniques.
  }, []);

  // Double the reviews for smooth infinite scroll
  const marqueeItems = [...reviews, ...reviews, ...reviews];

  return (
    <section className="py-32 md:py-48 bg-background overflow-hidden border-t border-border">
      <div className="container mx-auto px-4 md:px-6 mb-16 text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
          Client Experiences
        </h2>
        <p className="text-xl text-muted-foreground">
          What our clients say about working with us.
        </p>
      </div>

      <div className="relative w-full flex overflow-hidden group">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap">
          {marqueeItems.map((review, i) => (
            <div 
              key={`review-${i}`}
              className="w-[85vw] md:w-[400px] lg:w-[500px] shrink-0 mx-4 bg-card p-8 rounded-3xl border border-border shadow-sm whitespace-normal"
            >
              <div className="flex text-accent mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-lg text-foreground font-medium italic mb-8 leading-relaxed line-clamp-4">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-display font-bold text-lg">{review.author}</span>
                <span className="text-muted-foreground text-sm font-medium">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 text-center">
        <p className="text-muted-foreground text-sm font-medium">Source: Google reviews — real customer experiences.</p>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  );
}