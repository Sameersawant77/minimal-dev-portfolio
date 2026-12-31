import { cn } from "@/lib/utils";

export function HandwrittenNote({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "font-[family-name:var(--font-handwritten)] text-base leading-snug text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function HandwrittenArrow({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 80 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={cn("text-muted-foreground/70", className)}
      aria-hidden
      {...props}
    >
      <path d="M 4 40 C 20 8, 48 4, 76 12" />
      <path d="M 68 8 L 76 12 L 72 20" />
    </svg>
  );
}