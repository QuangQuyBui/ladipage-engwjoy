import { cn } from "@/lib/utils";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
  external?: boolean;
  onClick?: () => void;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  fullWidth = false,
  external = false,
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 ease-out cursor-pointer select-none";

  const variants = {
    primary:
      "bg-dusty-rose text-white shadow-[0_4px_12px_rgba(212,165,165,0.3)] hover:bg-dusty-rose-hover hover:scale-[1.02] active:scale-[0.98]",
    secondary:
      "bg-transparent border-2 border-dusty-rose text-dusty-rose hover:bg-dusty-rose hover:text-white active:scale-[0.98]",
    outline:
      "bg-transparent border border-warm-grey text-warm-grey hover:border-dusty-rose hover:text-dusty-rose active:scale-[0.98]",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-8 py-4 text-base",
    lg: "px-10 py-[18px] text-lg",
  };

  const classes = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
