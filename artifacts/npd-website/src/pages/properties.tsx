import { useState, useMemo } from 'react';
import { listings, whatsapp, localities, contact } from '@/config/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { MapPin, Phone, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';

export default function Properties() {
  const [filterAction, setFilterAction] = useState<string>('all');
  const [filterTypes, setFilterTypes] = useState<string[]>([]);
  const [filterLocalities, setFilterLocalities] = useState<string[]>([]);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const toggleType = (type: string) => {
    setFilterTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  const toggleLocality = (loc: string) => {
    setFilterLocalities(prev => prev.includes(loc) ? prev.filter(l => l !== loc) : [...prev, loc]);
  };

  const filteredListings = useMemo(() => {
    return listings.filter(listing => {
      if (filterAction !== 'all' && listing.action.toLowerCase() !== filterAction) return false;
      if (filterTypes.length > 0 && !filterTypes.includes(listing.type.toLowerCase())) return false;
      if (filterLocalities.length > 0) {
        const matchesLocality = filterLocalities.some(loc => listing.location.toLowerCase().includes(loc.toLowerCase()));
        if (!matchesLocality) return false;
      }
      return true;
    });
  }, [filterAction, filterTypes, filterLocalities]);

  const FiltersContent = () => (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="font-display font-semibold text-lg mb-4">I want to</h3>
        <RadioGroup value={filterAction} onValueChange={setFilterAction} className="flex flex-col gap-3">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="action-all" />
            <Label htmlFor="action-all">All</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="buy" id="action-buy" />
            <Label htmlFor="action-buy">Buy</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="rent" id="action-rent" />
            <Label htmlFor="action-rent">Rent</Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <h3 className="font-display font-semibold text-lg mb-4">Property Type</h3>
        <div className="flex flex-col gap-3">
          {['Flat', 'Villa', 'Plot', 'Commercial'].map(type => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox 
                id={`type-${type}`} 
                checked={filterTypes.includes(type.toLowerCase())}
                onCheckedChange={() => toggleType(type.toLowerCase())}
              />
              <Label htmlFor={`type-${type}`} className="cursor-pointer">{type}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-semibold text-lg mb-4">Locality</h3>
        <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {localities.map(loc => (
            <div key={loc} className="flex items-center space-x-2">
              <Checkbox 
                id={`loc-${loc}`} 
                checked={filterLocalities.includes(loc)}
                onCheckedChange={() => toggleLocality(loc)}
              />
              <Label htmlFor={`loc-${loc}`} className="cursor-pointer">{loc}</Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <main className="w-full pt-32 md:pt-40 pb-20 bg-muted/30 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">Properties</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Browse our curated selection of residential and commercial properties. 
            </p>
          </div>

          <Sheet open={isMobileFiltersOpen} onOpenChange={setIsMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="md:hidden w-full flex items-center justify-center gap-2 h-12 rounded-xl">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] sm:w-[350px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl text-left mb-6">Filters</SheetTitle>
              </SheetHeader>
              <FiltersContent />
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-64 lg:w-72 flex-shrink-0">
            <div className="sticky top-32 bg-card p-6 rounded-3xl border border-border shadow-sm">
              <FiltersContent />
            </div>
          </aside>

          {/* Property Grid */}
          <div className="flex-1">
            {filteredListings.length === 0 ? (
              <div className="bg-card border border-border rounded-3xl p-12 text-center flex flex-col items-center justify-center h-[50vh] min-h-[400px]">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                  <MapPin className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground mb-4">No properties match your filters</h3>
                <p className="text-muted-foreground mb-8 max-w-md">
                  We often have unlisted options or properties coming soon that might perfectly match your requirements.
                </p>
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-12">
                  <a href={whatsapp.enquiryUrl("Hi, I couldn't find a property matching my criteria on the website. Can you help?")} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat with us on WhatsApp
                  </a>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {filteredListings.map((listing) => (
                  <div 
                    key={listing.id}
                    className="group bg-card rounded-3xl overflow-hidden border border-border flex flex-col hover-elevate shadow-sm transition-all duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out group-hover:scale-105 group-hover:filter-none"
                        style={{ 
                          backgroundImage: `url("${listing.image}")`,
                          filter: 'grayscale(0.3) contrast(1.1) saturate(0.85)'
                        }}
                      />
                      <div className="absolute inset-0 bg-primary/15 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0 pointer-events-none" />
                      
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <span className="bg-background/95 backdrop-blur text-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                          {listing.type}
                        </span>
                        <span className="bg-primary/95 backdrop-blur text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                          For {listing.action}
                        </span>
                      </div>
                      
                      {listing.tags.includes('JDA Approved') && (
                         <div className="absolute top-4 right-4 bg-[#2E4034]/95 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                           JDA Approved
                         </div>
                      )}
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-4 gap-4">
                        <h3 className="font-display font-bold text-xl text-foreground line-clamp-2 leading-tight">
                          {listing.title}
                        </h3>
                      </div>
                      <div className="mb-4">
                        <span className="font-display font-bold text-2xl text-primary">
                          {listing.price}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-muted-foreground mb-6 text-sm">
                        <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span className="truncate">{listing.location}</span>
                      </div>

                      <div className="flex flex-wrap gap-3 mb-8 text-sm font-medium">
                        {listing.bhk && (
                          <div className="bg-muted px-3 py-1.5 rounded-lg text-foreground">{listing.bhk}</div>
                        )}
                        {listing.area && (
                          <div className="bg-muted px-3 py-1.5 rounded-lg text-foreground">{listing.area}</div>
                        )}
                      </div>

                      <div className="mt-auto grid grid-cols-2 gap-3">
                        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-11 px-0">
                          <a href={whatsapp.enquiryUrl(`Hi, I am interested in "${listing.title}" (${listing.id}).`)} target="_blank" rel="noopener noreferrer">
                            <MessageCircle className="w-4 h-4 mr-1.5" />
                            WhatsApp
                          </a>
                        </Button>
                        <Button asChild variant="outline" className="w-full border-border text-foreground hover:bg-muted rounded-full h-11 px-0">
                          <a href={`tel:${contact.phone}`}>
                            <Phone className="w-4 h-4 mr-1.5" />
                            Call
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}