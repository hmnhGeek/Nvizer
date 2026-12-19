import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getSavedArticles } from "../redux/actions/newsActions";
import NewsCard from "../components/NewsCard/NewsCard";
import SectionTitle from "../components/NewsGrid/SectionTitle";
import NoSavedArticles from "../components/NoSavedArticles/NoSavedArticles";

const SavedArticles = () => {
  const token = useSelector((state) => state.auth.token);
  const email = useSelector((state) => state.auth.username);
  const saved = useSelector((state) => state.news.favs);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (token) {
      dispatch(getSavedArticles({ email, token }));
    } else {
      navigate("/login");
    }
  }, [token]);

  if (saved && saved.length > 0)
    return (
      <section className="page">
        <SectionTitle eyebrow="Your library" title="Saved articles" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {saved.map((news) => (
            <div key={news?._id} className="min-w-0">
              <NewsCard news={news.article} isFavourite={true} />
            </div>
          ))}
        </div>
      </section>
    );

  return <NoSavedArticles />;
};

export default SavedArticles;
