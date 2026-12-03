import Link from "next/link";

const variants = {
  primary: "bg-foreground text-background hover:bg-foreground/85",
  secondary: "border border-border-strong bg-surface text-foreground hover:border-foreground/40 hover:bg-surface-subtle",
};

export default function Button({ href, variant = "primary", external = false, className = "", children }) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-colors ${variants[variant]} ${className}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={classes}
    >
      {children}
    </a>
  );
}
