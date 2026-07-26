import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Home, MessageCircle } from 'lucide-react';
import { whatsapp } from '@/config/site';

export default function NotFound() {
  return (
    <main className="w-full min-h-[80vh] flex flex-col items-center justify-center bg-background px-4 text-center">
      <div className="max-w-md w-full">
        <h1 className="font-display font-bold text-8xl md:text-9xl text-primary mb-4">404</h1>
        <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">Page Not Found</h2>
        <p className="text-lg text-muted-foreground mb-10">
          The property or page you are looking for might have been sold, removed, or is temporarily unavailable.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto rounded-full bg-foreground text-background hover:bg-foreground/90 h-14 px-8">
            <Link href="/">
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto rounded-full border-border text-foreground hover:bg-muted h-14 px-8">
            <a href={whatsapp.enquiryUrl("Hi, I couldn't find a page on your website. Can you assist me?")} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5 mr-2" />
              Get Help
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}