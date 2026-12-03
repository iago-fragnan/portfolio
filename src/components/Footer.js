import SocialLinks from "./SocialLinks";

export default function Footer({ name, socials }) {
  return (
    <footer className="border-t border-border">
      <div className="wrapper flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="font-mono text-xs text-subtle">
          &copy; {new Date().getFullYear()} {name}
        </p>
        <SocialLinks socials={socials} />
      </div>
    </footer>
  );
}
