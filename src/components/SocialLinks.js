import Icon from "./Icon";

const networks = [
  { key: "github", name: "GitHub" },
  { key: "linkedin", name: "LinkedIn" },
  { key: "instagram", name: "Instagram" },
  { key: "youtube", name: "YouTube" },
  { key: "email", name: "E-mail" },
];

export function getSocialLinks(socials) {
  return networks
    .filter(({ key }) => socials[key])
    .map(({ key, name }) => {
      const isEmail = key === "email";
      return {
        key,
        name,
        icon: `/assets/svg/${key}.svg`,
        href: isEmail ? `mailto:${socials[key]}` : socials[key],
        label: isEmail ? socials[key] : socials[key].replace(/^https?:\/\/(www\.)?/, ""),
        external: !isEmail,
      };
    });
}

export default function SocialLinks({ socials, className = "" }) {
  return (
    <ul className={`flex flex-wrap items-center gap-1 ${className}`}>
      {getSocialLinks(socials).map(({ key, name, href, icon, external }) => (
        <li key={key}>
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={name}
            title={name}
            className="flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
          >
            <Icon src={icon} className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
