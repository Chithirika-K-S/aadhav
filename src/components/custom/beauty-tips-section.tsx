import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";

const tips = [
  {
    title: "Tip for Healthy Hair",
    description: "Regularly trim your hair every 6-8 weeks to prevent split ends and promote healthy growth. A good trim keeps your hair looking fresh and vibrant.",
    image: "https://placehold.co/600x400.png",
    hint: "healthy hair"
  },
  {
    title: "Skincare Secrets",
    description: "Always remove your makeup before bed to prevent clogged pores and breakouts. Use a gentle cleanser for a fresh, clean face.",
    image: "https://placehold.co/600x400.png",
    hint: "skincare routine"
  },
  {
    title: "Perfect Manicure Tip",
    description: "Moisturize your cuticles daily with oil to keep them soft and prevent them from drying out. This is key to a long-lasting, beautiful manicure.",
    image: "https://placehold.co/600x400.png",
    hint: "perfect manicure"
  },
];

export default function BeautyTipsSection() {
  return (
    <section>
      <h2 className="font-headline text-3xl font-bold mb-6">Beauty Tips</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tips.map((tip, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <CardHeader className="p-0">
               <Image
                  src={tip.image}
                  alt={tip.title}
                  width={600}
                  height={400}
                  className="w-full h-40 object-cover"
                  data-ai-hint={tip.hint}
                />
            </CardHeader>
            <CardContent className="p-4 flex-grow">
              <h3 className="font-headline text-lg font-semibold">{tip.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{tip.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
