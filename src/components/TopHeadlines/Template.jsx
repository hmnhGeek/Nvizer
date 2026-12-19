import React from "react";
import authApi from "../../Api/authApi";
import NewsGrid from "../NewsGrid/NewsGrid";
import SectionTitle from "../NewsGrid/SectionTitle";
import { useQuery } from "react-query";
import Spinner from "../Spinner/Spinner";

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
      <SectionTitle eyebrow="Top headlines" title={title} />
      <NewsGrid articles={data.data.articles} />
    </section>
  );
};

export default Template;
