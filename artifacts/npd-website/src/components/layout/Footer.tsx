import { Link } from 'wouter';
import { site, contact, whatsapp } from '@/config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground pt-20 pb-24 md:pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="block font-display font-bold text-3xl text-primary-foreground leading-none tracking-tight">National</span>
              <span className="block font-sans font-medium text-sm text-accent leading-none mt-1 uppercase tracking-wider">Property Dealer</span>
            </div>
            <p className="text-secondary-foreground/80 font-medium max-w-sm">
              {site.tagline}
            </p>
            {/* TODO: client to supply social links */}
            <div className="flex items-center gap-4 mt-2">
              <div className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer" aria-label="Facebook">FB</div>
              <div className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer" aria-label="Instagram">IG</div>
              <div className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer" aria-label="WhatsApp">WA</div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-semibold text-xl text-primary-foreground">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-secondary-foreground/80 hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-secondary-foreground/80 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/properties" className="text-secondary-foreground/80 hover:text-accent transition-colors">Properties</Link></li>
              <li><Link href="/services" className="text-secondary-foreground/80 hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/contact" className="text-secondary-foreground/80 hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-semibold text-xl text-primary-foreground">Contact Us</h3>
            <ul className="flex flex-col gap-4 text-secondary-foreground/80">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 flex-shrink-0 bg-accent/20 text-accent rounded flex items-center justify-center text-xs font-bold">📍</div>
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex-shrink-0 bg-accent/20 text-accent rounded flex items-center justify-center text-xs font-bold">📞</div>
                <a href={`tel:${contact.phone}`} className="hover:text-accent transition-colors">{contact.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex-shrink-0 bg-accent/20 text-accent rounded flex items-center justify-center text-xs font-bold">💬</div>
                <a href={whatsapp.enquiryUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Chat on WhatsApp</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 flex-shrink-0 bg-accent/20 text-accent rounded flex items-center justify-center text-xs font-bold">🕒</div>
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-secondary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/60">
          <p>© {currentYear} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-secondary-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-secondary-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}