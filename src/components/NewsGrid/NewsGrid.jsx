import React from "react";
import { useSelector } from "react-redux";
import NewsCard from "../NewsCard/NewsCard";

// Responsive card grid; with `featureFirst` the first article is shown large.
const NewsGrid = ({ articles, featureFirst = false }) => {
  const saved = useSelector((state) => state.news.favs);
  const isSaved = (news) => () =>
    saved.some((x) => x.article.url === news.url);

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {articles.map((news, index) => {
        const featured = featureFirst && index === 0;
        return (
          <div
            key={news.url}
            className={`min-w-0 ${featured ? "col-span-full" : ""}`}
          >
            <NewsCard
              news={news}
              featured={featured}
              isFavourite={isSaved(news)}
            />
          </div>
        );
      })}
    </div>
  );
};

export default NewsGrid;
