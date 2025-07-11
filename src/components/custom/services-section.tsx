import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors, Sparkles, PaintBrush, Hand, Footprints, Wind } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: "Haircuts & Styling",
    description: "Precision cuts and elegant styling for all occasions.",
  },
  {
    icon: PaintBrush,
    title: "Color & Highlights",
    description: "Vibrant, long-lasting color from our expert colorists.",
  },
  {
    icon: Sparkles,
    title: "Beauty Treatments",
    description: "Facials, waxing, and more to enhance your natural beauty.",
  },
  {
    icon: Hand,
    title: "Manicures",
    description: "Perfectly polished nails with our premium manicure services.",
  },
  {
    icon: Footprints,
    title: "Pedicures",
    description: "Relax and rejuvenate with our soothing pedicure treatments.",
  },
  {
    icon: Wind,
    title: "Blowouts",
    description: "Get a stunning, long-lasting blowout for any hair type.",
  },
];

export default function ServicesSection() {
  return (
    <section>
      <h2 className="font-headline text-3xl font-bold mb-6">Our Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto bg-accent text-accent-foreground rounded-full h-16 w-16 flex items-center justify-center">
                <service.icon className="h-8 w-8" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
              <p className="text-muted-foreground mt-2 text-sm">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
