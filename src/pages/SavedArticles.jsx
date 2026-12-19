import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getSavedArticles } from "../redux/actions/newsActions";
import NewsGrid from "../components/NewsGrid/NewsGrid";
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
        <NewsGrid articles={saved.map((item) => item.article)} />
      </section>
    );

  return <NoSavedArticles />;
};

export default SavedArticles;
