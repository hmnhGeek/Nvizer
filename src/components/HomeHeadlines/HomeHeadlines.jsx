import React from "react";
import authApi from "../../Api/authApi";
import { useQuery } from "react-query";
import Spinner from "../Spinner/Spinner";
import NewsGrid from "../NewsGrid/NewsGrid";
import SectionTitle from "../NewsGrid/SectionTitle";

const fetchHomeHeadlines = async () => {
  return await authApi.get("/news/top_headlines", {
    params: { category: "general" },
  });
};

const HomeHeadlines = () => {
  const { isLoading, data, isError } = useQuery(
    "home-headlines",
    fetchHomeHeadlines,
    {
      staleTime: 1000 * 60 * 5,
      cacheTime: 1000 * 60 * 5,
    }
  );

  if (isLoading) return <Spinner />;
  if (isError || !data)
    return (
      <p className="text-center m-8">
        News could not be loaded right now. Please try again later.
      </p>
    );
  if (data.data.articles.length === 0) return null;
  return (
    <section className="page">
      <SectionTitle eyebrow="Top stories" title="General headlines" />
      <NewsGrid articles={data.data.articles} featureFirst />
    </section>
  );
};

export default HomeHeadlines;
