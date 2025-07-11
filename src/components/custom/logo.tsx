import { cn } from "@/lib/utils";
import Image from "next/image";

const sizeClasses = {
  sm: {
    width: 40,
    height: 40,
    text: "text-2xl",
  },
  md: {
    width: 56,
    height: 56,
    text: "text-3xl",
  },
};

const Logo = ({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) => {
  const { width, height, text } = sizeClasses[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image 
        src={`https://placehold.co/${width}x${height}.png`} 
        alt="Velvet Luxe logo"
        width={width}
        height={height}
        data-ai-hint="logo diamond"
        className="rounded-md" 
      />
      <h1 className={cn(text, "font-headline font-bold text-primary-foreground tracking-tight")}>
        Velvet Luxe
      </h1>
    </div>
  );
};

export default Logo;
