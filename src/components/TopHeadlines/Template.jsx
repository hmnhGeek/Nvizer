import React from "react";
import authApi from "../../Api/authApi";
import NewsCard from "../NewsCard/NewsCard";
import { useQuery } from "react-query";
import Spinner from "../Spinner/Spinner";
import { useSelector } from "react-redux";

const fetchTopHeadlinesOnTopic = async (category) => {
  return await authApi.get("/news/top_headlines", { params: { category } });
};

const Template = ({ title, category }) => {
  const { isLoading, isError, data } = useQuery(
    ["top-headlines", category],
    () => fetchTopHeadlinesOnTopic(category),
    {
      staleTime: 1000 * 60 * 5,
      cacheTime: 1000 * 60 * 5,
      enabled: !!category,
    }
  );

  const saved = useSelector((state) => state.news.favs);

  if (isLoading) return <Spinner />;
  if (isError || !data)
    return (
      <p className="text-center m-8">
        News could not be loaded right now. Please try again later.
      </p>
    );
  if (data.data.articles.length === 0) return null;
  return (
    <div
      id="general-headlines-container"
      className="flex flex-col overflow-x-hidden m-2"
    >
      <div id="companies-title" className="flex justify-center gap-2 mt-5">
        <span className="font-medium">{title.toUpperCase()}</span>
      </div>
      <div className="flex flex-wrap justify-center items-center m-8 overflow-x:hidden">
        {data.data.articles.map((news, index) => (
          <div key={index}>
            <NewsCard
              news={news}
              className="sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6"
              isFavourite={() =>
                saved.filter((x) => {
                  return x.article.url === news.url;
                })?.length >= 1
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Template;
