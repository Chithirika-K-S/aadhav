import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const offers = [
  {
    title: "20% Off All Haircuts",
    description: "Refresh your look with a stylish new haircut from our expert stylists. Limited time offer!",
    image: "https://placehold.co/600x400.png",
    hint: "woman haircut"
  },
  {
    title: "Deluxe Manicure & Pedicure Combo",
    description: "Pamper yourself with our luxurious manicure and pedicure package. Includes massage and premium polish.",
    image: "https://placehold.co/600x400.png",
    hint: "manicure pedicure"
  },
  {
    title: "Free Deep Conditioning Treatment",
    description: "Book any color service and receive a complimentary deep conditioning treatment to nourish your hair.",
    image: "https://placehold.co/600x400.png",
    hint: "hair treatment"
  },
];

export default function OffersSection() {
  return (
    <section>
      <h2 className="font-headline text-3xl font-bold mb-6">Exclusive Offers</h2>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {offers.map((offer, index) => (
            <CarouselItem key={index} className="md:basis-1/2">
              <div className="p-1">
                <Card className="overflow-hidden h-full">
                  <CardHeader className="p-0">
                     <Image
                        src={offer.image}
                        alt={offer.title}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover"
                        data-ai-hint={offer.hint}
                      />
                  </CardHeader>
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="mb-2">Special Offer</Badge>
                    <h3 className="font-headline text-xl font-semibold">{offer.title}</h3>
                    <p className="text-muted-foreground mt-2 text-sm">{offer.description}</p>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-12" />
        <CarouselNext className="mr-12" />
      </Carousel>
    </section>
  );
}
