import { cn } from "@/lib/utils";

/** Compact “SS” monogram for command menu / brand menu (readable at small sizes). */
export function PortfolioMark({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex font-mono font-semibold tracking-tighter text-current",
        className
      )}
      aria-hidden
      {...props}
    >
      SS
    </span>
  );
}

export function getMarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 24" role="img"><text x="24" y="17" text-anchor="middle" fill="${color}" font-family="ui-monospace, monospace" font-size="14" font-weight="600">SS</text></svg>`;
}