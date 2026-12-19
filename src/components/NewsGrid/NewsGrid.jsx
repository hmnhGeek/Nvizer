import React from "react";
import { useSelector } from "react-redux";
import NewsCard from "../NewsCard/NewsCard";

// Laid out like a newspaper: a front-page block (lead story between two
// side columns), then the remaining stories in ruled columns.
const NewsGrid = ({ articles, featureFirst = true }) => {
  const saved = useSelector((state) => state.news.favs);
  // stories rise in one after another
  const card = (news, variant) => (
    <div
      key={news.url}
      className="h-full motion-safe:animate-rise"
      style={{
        animationDelay: `${Math.min(articles.indexOf(news), 8) * 70}ms`,
      }}
    >
      <NewsCard
        news={news}
        variant={variant}
        isFavourite={() => saved.some((x) => x.article.url === news.url)}
      />
    </div>
  );

  const hasFront = featureFirst && articles.length >= 4;
  const [lead, ...others] = articles;
  const side = others.slice(0, 2);
  const briefs = others.slice(2, 5);
  const rest = hasFront ? others.slice(5) : articles;

  return (
    <>
      {hasFront && (
        <div className="grid grid-cols-1 gap-y-8 border-b border-ink/20 pb-8 md:grid-cols-2 lg:grid-cols-12">
          <div className="min-w-0 md:col-span-2 lg:order-2 lg:col-span-6 lg:border-x lg:border-ink/20 lg:px-8">
            {card(lead, "lead")}
          </div>
          <div className="min-w-0 divide-y divide-ink/20 border-t border-ink/20 pt-8 md:pr-6 lg:order-1 lg:col-span-3 lg:border-t-0 lg:pt-0">
            {side.map((news) => (
              <div key={news.url} className="py-6 first:pt-0 last:pb-0">
                {card(news, "side")}
              </div>
            ))}
          </div>
          <div className="min-w-0 divide-y divide-ink/20 border-t border-ink/20 pt-8 md:border-l md:pl-6 lg:order-3 lg:col-span-3 lg:border-l-0 lg:border-t-0 lg:pt-0">
            {briefs.map((news) => (
              <div key={news.url} className="py-5 first:pt-0 last:pb-0">
                {card(news, "brief")}
              </div>
            ))}
          </div>
        </div>
      )}
      {rest.length > 0 && (
        // the negative margin hides the rule left of the first column
        <div className="mt-8 overflow-hidden">
          <div className="-ml-[calc(1.25rem+1px)] -mr-5 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((news) => (
              <div key={news.url} className="min-w-0 border-l border-ink/20 px-5">
                {card(news, "column")}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default NewsGrid;
