import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "dark" | "light";
  className?: string;
  external?: boolean;
};

const styles = {
  primary: "bg-brand text-white shadow-[0_14px_34px_-14px_rgb(228_70_127/0.75)] hover:brightness-110",
  ghost: "border border-black/15 bg-white text-ink hover:border-black/40",
  dark: "bg-ink text-white hover:bg-magenta-600",
  light: "bg-white text-ink hover:bg-magenta-100",
};

export function Button({ href, children, variant = "primary", className = "", external }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-magenta-500 ${styles[variant]} ${className}`}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
