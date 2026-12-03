import Icon from "./Icon";

const icons = {
  "C++": "cpp",
  "C#": "csharp",
  Java: "java",
  JavaScript: "javascript",
  MySQL: "mysql",
  PHP: "php",
  Python: "python",
  React: "react",
};

export default function TechBadge({ name }) {
  const icon = icons[name];

  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted">
      {icon && <Icon src={`/assets/svg/languages/${icon}.svg`} className="h-3.5 w-3.5 text-subtle" />}
      {name}
    </span>
  );
}
