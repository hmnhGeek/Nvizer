import React from "react";

const SectionTitle = ({ eyebrow, title, children }) => (
  <div className="mb-6 mt-8 flex flex-wrap items-end justify-between gap-3">
    <div className="min-w-0">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-1 break-words text-2xl font-semibold sm:text-3xl">
        {title}
      </h1>
    </div>
    {children}
  </div>
);

export default SectionTitle;
