import React from "react";

// Newspaper masthead: dateline, large serif title and a double rule
const SectionTitle = ({ eyebrow, title, children }) => (
  <header className="masthead mb-8 mt-8 border-t-4 border-ink text-center motion-safe:animate-rise">
    <div className="flex items-center justify-between gap-3 border-b border-ink/20 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/60">
      <span className="hidden sm:block">
        {new Date().toLocaleDateString(undefined, {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </span>
      <span className="mx-auto text-primary sm:mx-0">{eyebrow}</span>
      <span className="hidden sm:block">Nvizer edition</span>
    </div>
    <h1 className="break-words border-b-4 border-double border-ink/80 py-4 font-news text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
      <span>{title}</span>
    </h1>
    {children && <div className="mt-4 flex justify-center">{children}</div>}
  </header>
);

export default SectionTitle;
