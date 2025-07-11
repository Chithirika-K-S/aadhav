import { Diamond } from "lucide-react";
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Diamond className="h-8 w-8 text-primary" />
      <h1 className="font-headline text-3xl font-bold text-primary-foreground tracking-tight">
        Velvet Luxe
      </h1>
    </div>
  );
};

export default Logo;
