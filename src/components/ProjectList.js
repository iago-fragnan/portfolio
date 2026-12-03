"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";

let savedOrder = "newest";

export default function ProjectList({ texts, items }) {
  const [order, setOrder] = useState(() => savedOrder);

  const options = [
    { value: "newest", label: texts.newest },
    { value: "oldest", label: texts.oldest },
  ];
  const visibleItems = order === "newest" ? items : [...items].reverse();

  return (
    <>
      <SectionHeading id="projects-title" title={texts.title} >
        <div
          role="group"
          aria-label={texts.sortBy}
          className="inline-flex self-start rounded-md border border-border bg-surface-subtle p-0.5 sm:self-auto"
        >
          {options.map(({ value, label }) => {
            const active = value === order;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  savedOrder = value;
                  setOrder(value);
                }}
                className={`min-h-9 cursor-pointer rounded-[5px] px-3.5 text-xs font-medium transition-colors ${active
                  ? "bg-surface text-foreground shadow-[0_1px_2px_rgb(20_20_19/0.06)]"
                  : "text-muted hover:text-foreground"
                  }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </SectionHeading>

      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {visibleItems.map(({ slug, card }) => (
          <li key={slug}>{card}</li>
        ))}
      </ul>
    </>
  );
}
