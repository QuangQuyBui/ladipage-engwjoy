import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface CardProps {
  icon?: LucideIcon;
  title?: string;
  description: string;
  className?: string;
}

export function Card({ icon: Icon, title, description, className }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl p-6 md:p-8",
        "shadow-[0_2px_8px_rgba(0,0,0,0.08)]",
        "hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:-translate-y-1",
        "transition-all duration-300 ease-out",
        className
      )}
    >
      {Icon && (
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-cream flex items-center justify-center mb-5">
          <Icon className="w-8 h-8 md:w-10 md:h-10 text-dusty-rose" strokeWidth={1.5} />
        </div>
      )}
      {title && (
        <h3 className="text-lg md:text-xl font-semibold text-text-primary mb-3">
          {title}
        </h3>
      )}
      <p className="text-text-secondary text-sm md:text-base leading-relaxed">
        {description}
      </p>
    </div>
  );
}
