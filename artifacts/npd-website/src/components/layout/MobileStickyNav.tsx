import { PhoneCall, MessageCircle } from 'lucide-react';
import { contact, whatsapp } from '@/config/site';

export function MobileStickyNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-stretch">
        <a 
          href={`tel:${contact.phone}`} 
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 text-foreground font-medium hover:bg-muted/50 transition-colors active-elevate"
        >
          <PhoneCall className="w-5 h-5 text-primary" />
          <span className="text-xs">Call Now</span>
        </a>
        <div className="w-px h-10 bg-border flex-shrink-0" />
        <a 
          href={whatsapp.enquiryUrl()} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 text-foreground font-medium hover:bg-muted/50 transition-colors active-elevate"
        >
          <MessageCircle className="w-5 h-5 text-[#25D366]" />
          <span className="text-xs">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}