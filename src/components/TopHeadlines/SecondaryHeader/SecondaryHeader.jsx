import React, { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

function SecondaryHeader(props) {
  const categories = [
    "general",
    "world",
    "nation",
    "business",
    "technology",
    "entertainment",
    "sports",
    "science",
    "health",
  ];

  const rowRef = useRef(null);
  const { pathname } = useLocation();

  // keep the selected category visible on narrow screens
  useEffect(() => {
    const center = () => {
      const row = rowRef.current;
      const active = row?.querySelector('[aria-current="page"]');
      if (!active) return;
      const a = active.getBoundingClientRect();
      const r = row.getBoundingClientRect();
      row.scrollLeft += a.left + a.width / 2 - (r.left + r.width / 2);
    };
    center();
    // chip widths change once the web font arrives
    document.fonts?.ready.then(center);
  }, [pathname]);

  // one swipeable row on small screens, centred when it fits
  return (
    <nav aria-label="Categories" className="border-b border-ink/20">
      <div ref={rowRef} className="page overflow-x-auto py-3 [scrollbar-width:none]">
        <div className="mx-auto flex w-max gap-2">
          {categories.map((category) => (
            <NavLink
              key={category}
              to={`/top-headlines/${category}`}
              className={({ isActive }) =>
                `border-b-2 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                  isActive
                    ? "border-ink text-ink"
                    : "border-transparent text-ink/50 hover:text-ink"
                }`
              }
            >
              {category}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default SecondaryHeader;
