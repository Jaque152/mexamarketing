import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "cream" | "dark";
}

export function Logo({ className, variant = "default" }: LogoProps) {
  const textColor = variant === "dark" ? "text-ink" : "text-cream-paper";

  return (
    <div className={cn("group inline-flex shrink-0 items-center gap-2.5", className)}>
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-clay text-ink transition-transform duration-300 group-hover:-rotate-6 sm:h-11 sm:w-11">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
          <path d="M4 19V5l8 8 8-8v14" />
        </svg>
      </div>
      <div className={cn("flex flex-col", textColor)}>
        <span className="font-display text-[1.5rem] font-extrabold leading-[0.85] tracking-[-0.075em] sm:text-[1.9rem]">mexa</span>
        <span className="mt-1 font-sans text-[0.5rem] font-bold leading-none tracking-[0.21em] sm:text-[0.59rem]">MARKETING</span>
      </div>
    </div>
  );
}
