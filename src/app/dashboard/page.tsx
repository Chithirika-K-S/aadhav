import OffersSection from "@/components/custom/offers-section";
import ServicesSection from "@/components/custom/services-section";
import BookingSection from "@/components/custom/booking-section";
import { Separator } from "@/components/ui/separator";
import BeautyTipsSection from "@/components/custom/beauty-tips-section";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card py-8">
        <div className="container mx-auto px-4">
          <h1 className="font-headline text-4xl font-bold text-primary-foreground md:text-5xl">
            Your Dashboard
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Explore our offers, services, and book your next appointment.
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <OffersSection />
            <Separator />
            <ServicesSection />
            <Separator />
            <BeautyTipsSection />
          </div>
          <div className="lg:col-span-1">
            <BookingSection />
          </div>
        </div>
      </div>
    </div>
  );
}
