import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { contact, site, whatsapp } from '@/config/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required").optional().or(z.literal('')),
  message: z.string().min(10, "Message is too short"),
  honey: z.string().max(0, "Invalid submission") // honeypot
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      message: '',
      honey: ''
    }
  });

  const onSubmit = (data: FormValues) => {
    setIsSubmitting(true);
    
    // Check honeypot
    if (data.honey) {
      setIsSubmitting(false);
      return;
    }

    // Format message for WhatsApp
    const waText = `*New Website Enquiry*%0A%0A*Name:* ${data.name}%0A*Phone:* ${data.phone}${data.email ? `%0A*Email:* ${data.email}` : ''}%0A%0A*Message:*%0A${data.message}`;
    
    // Simulate slight delay for UX
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      window.open(whatsapp.enquiryUrl(waText), '_blank', 'noopener,noreferrer');
      form.reset();
    }, 600);
  };

  return (
    <main className="w-full pt-32 md:pt-40 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-6">Contact Us</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Get in touch with us today. We are always ready to assist you with your property needs in Jaipur.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Col: Contact Info & Map */}
          <div className="flex flex-col gap-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="bg-card p-8 rounded-3xl border border-border shadow-sm flex flex-col items-center text-center hover-elevate transition-all">
                 <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
                   <Phone className="w-8 h-8" />
                 </div>
                 <h3 className="font-display font-bold text-xl mb-2">Call Us</h3>
                 <a href={`tel:${contact.phone}`} className="text-muted-foreground hover:text-primary transition-colors text-lg">{contact.phoneDisplay}</a>
               </div>
               
               <div className="bg-card p-8 rounded-3xl border border-border shadow-sm flex flex-col items-center text-center hover-elevate transition-all">
                 <div className="w-16 h-16 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center mb-6">
                   <MessageCircle className="w-8 h-8" />
                 </div>
                 <h3 className="font-display font-bold text-xl mb-2">WhatsApp</h3>
                 <a href={whatsapp.enquiryUrl()} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#25D366] transition-colors text-lg">Chat with us</a>
               </div>

               <div className="bg-card p-8 rounded-3xl border border-border shadow-sm flex flex-col items-center text-center sm:col-span-2 hover-elevate transition-all">
                 <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-6">
                   <MapPin className="w-8 h-8" />
                 </div>
                 <h3 className="font-display font-bold text-xl mb-2">Office Address</h3>
                 <p className="text-muted-foreground text-lg max-w-sm">{site.address}</p>
               </div>
            </div>

            {/* Map Embed */}
            <div className="w-full h-[400px] rounded-3xl overflow-hidden border border-border shadow-sm bg-muted relative">
               {/* Embed Google Map for 308 Vijay Path Tilak Nagar Jaipur */}
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1182390886634!2d75.82395641499712!3d26.89966148313359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db6c4e09f5db9%3A0x6d9f783109a9dbd4!2sVijay%20Path%2C%20Gurunanakpura%2C%20Tilak%20Nagar%2C%20Jaipur%2C%20Rajasthan%20302004!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen={false} 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 title="Office Location Map"
               ></iframe>
            </div>
          </div>

          {/* Right Col: Form */}
          <div className="bg-card p-8 md:p-12 rounded-3xl border border-border shadow-sm">
            <h2 className="font-display font-bold text-3xl mb-2">Send us a message</h2>
            <p className="text-muted-foreground mb-8">Fill out the form below and we'll reply to you on WhatsApp.</p>

            <div aria-live="polite" className="mb-6">
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 text-green-800 border border-green-200 rounded-xl flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 mt-0.5 shrink-0" />
                  <p>Message ready! Redirecting to WhatsApp to complete your inquiry.</p>
                </div>
              )}
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Honeypot */}
                <div className="hidden">
                  <FormField
                    control={form.control}
                    name="honey"
                    render={({ field }) => <Input {...field} tabIndex={-1} autoComplete="off" />}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="h-12 bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number *</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 98765 43210" type="tel" className="h-12 bg-background" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" type="email" className="h-12 bg-background" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Message *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="I am looking for a 3BHK flat in Tilak Nagar..." 
                          className="min-h-[150px] resize-y bg-background p-4" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg rounded-full"
                >
                  {isSubmitting ? 'Preparing Message...' : 'Send Enquiry via WhatsApp'}
                  {!isSubmitting && <ArrowRight className="w-5 h-5 ml-2" />}
                </Button>
              </form>
            </Form>
          </div>
          
        </div>
      </div>
    </main>
  );
}

function ArrowRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}