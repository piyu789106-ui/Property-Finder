import { CheckCircle2 } from 'lucide-react';
import { services } from '@/config/site';

export default function About() {
  return (
    <main className="w-full pt-32 md:pt-40 pb-20">
      
      {/* Header */}
      <section className="container mx-auto px-4 md:px-6 mb-24 max-w-4xl text-center">
        <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-6">Rooted in Jaipur's Property Market</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          For over two decades, we have been the silent force behind successful real estate acquisitions across Tilak Nagar, Vaishali Nagar, and beyond.
        </p>
      </section>

      {/* Narrative */}
      <section className="container mx-auto px-4 md:px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-muted">
             {/* /* TODO: client to confirm specifics and provide real photo */ }
             <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/seed/jaipur-heritage-office/800/800")', filter: 'grayscale(0.3) contrast(1.1) saturate(0.85)' }} />
             <div className="absolute inset-0 bg-primary/10 mix-blend-multiply pointer-events-none" />
          </div>
          <div>
            <h2 className="font-display font-bold text-4xl text-foreground mb-8">Our Journey</h2>
            <div className="prose prose-lg text-muted-foreground">
              <p>
                National Property Dealer began with a simple observation: property buyers in Jaipur needed more than just a transaction facilitator. They needed a local ally who understood the legal nuances, the real market values, and the future potential of developing localities.
              </p>
              <p>
                Operating out of our Gurunanakpura office in Tilak Nagar, we built our reputation on straight talk. If a property has title issues, we say so. If a locality is overpriced, we advise against it. This unapologetic honesty is why over 150 families have given us 5-star ratings on Google, and why our business grows almost entirely through referrals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Detailed */}
      <section className="bg-muted py-24 mb-32">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-display font-bold text-4xl text-center text-foreground mb-16">How We Add Value</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-5xl mx-auto">
            {services.map((service, idx) => (
              <div key={idx} className="flex gap-4">
                <CheckCircle2 className="w-8 h-8 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-display font-bold text-2xl text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Team Placeholder */}
      <section className="container mx-auto px-4 md:px-6 mb-32 text-center">
        <h2 className="font-display font-bold text-4xl text-foreground mb-16">Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-48 h-48 rounded-full bg-border mb-6 overflow-hidden relative">
                {/* /* TODO: client to supply names/photos/designations */ }
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">Photo</div>
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-1">Name Placeholder</h3>
              <p className="text-muted-foreground">Role / Designation</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Placeholder */}
      <section className="container mx-auto px-4 md:px-6 max-w-3xl text-center border-t border-border pt-20">
        <h2 className="font-display font-bold text-3xl text-foreground mb-12">Certifications & Associations</h2>
        <div className="flex flex-wrap justify-center gap-12 items-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           {/* /* TODO: client to supply RERA number — do not invent */ }
           <div className="h-16 px-6 border-2 border-dashed border-foreground/30 flex items-center justify-center font-bold text-xl rounded-xl">RERA REGISTERED</div>
           <div className="h-16 px-6 border-2 border-dashed border-foreground/30 flex items-center justify-center font-bold text-xl rounded-xl">LOCAL ASSOCIATION LOGO</div>
        </div>
      </section>

    </main>
  );
}