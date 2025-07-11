import { cn } from "@/lib/utils";
import Image from "next/image";

const sizeClasses = {
  sm: {
    width: 120,
    height: 120,
  },
  md: {
    width: 160,
    height: 160,
  },
};

const Logo = ({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) => {
  const { width, height } = sizeClasses[size];

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <Image 
        src="/logo.png" 
        alt="Velvet Luxury Salon logo"
        width={width}
        height={height}
        className="rounded-md" 
      />
    </div>
  );
};

export default Logo;
