import { Clock, MessageCircle, Shield, FileText } from 'lucide-react';

export function WhyChooseUs() {
  const pillars = [
    {
      title: '24-Hour Availability',
      desc: 'Real estate doesn\'t sleep, and neither do we. Whether you\'re an NRI in a different time zone or have an urgent query, we are always reachable.',
      icon: Clock
    },
    {
      title: 'WhatsApp-First Responsiveness',
      desc: 'No endless email threads or missed calls. We communicate where you are most comfortable, ensuring immediate answers and rapid updates.',
      icon: MessageCircle
    },
    {
      title: 'Transparent Dealings',
      desc: 'Clear pricing, honest appraisals, and no hidden fees. We build trust by keeping every step of the transaction completely visible to you.',
      icon: Shield
    },
    {
      title: 'Legal Verification Support',
      desc: 'We assist with title checks, JDA approvals, and RERA compliance documentation, safeguarding your investment from future legal complications.',
      icon: FileText
    }
  ];

  return (
    <section className="py-32 md:py-48 bg-muted">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-6">
            The National Property Dealer Standard
          </h2>
          <p className="text-xl text-muted-foreground">
            Why 150+ families and investors in Jaipur chose us for their real estate needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="bg-card p-10 md:p-12 rounded-3xl border border-border shadow-sm hover-elevate transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-4">{pillar.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}