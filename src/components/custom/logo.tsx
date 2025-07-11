import { Diamond } from "lucide-react";
import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: {
    icon: "h-6 w-6",
    text: "text-2xl",
  },
  md: {
    icon: "h-8 w-8",
    text: "text-3xl",
  },
};

const Logo = ({ className, size = "md" }: { className?: string, size?: "sm" | "md" }) => {
  const { icon, text } = sizeClasses[size];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Diamond className={cn(icon, "text-primary")} />
      <h1 className={cn(text, "font-headline font-bold text-primary-foreground tracking-tight")}>
        Velvet Luxe
      </h1>
    </div>
  );
};

export default Logo;
