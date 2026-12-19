import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as faRegularStar } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { removeArticle, saveNews } from "../../redux/actions/newsActions";
import ArticleReader from "../ArticleReader/ArticleReader";

const formatDate = (value) =>
  new Date(value).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const NewsCard = ({ news, isFavourite = false, featured = false }) => {
  const token = useSelector((state) => state.auth.token);
  const email = useSelector((state) => state.auth.username);

  // update the isFav as soon as it changes
  const [isFav, setIsFav] = useState(isFavourite);
  useEffect(() => setIsFav(isFavourite), [isFavourite]);
  const [imageFailed, setImageFailed] = useState(false);

  const dispatch = useDispatch();

  // the open article lives in history state, so the Back button closes it
  const navigate = useNavigate();
  const location = useLocation();
  const isReading = location.state?.reading === news.url;

  const openReader = (e) => {
    // ctrl/cmd/shift click still opens the original article in a new tab
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    navigate(location, { state: { reading: news.url } });
  };

  const toggleSave = () => {
    let wasFav = isFav;
    setIsFav((x) => !x);

    if (!wasFav) dispatch(saveNews({ news, email, token }));
    else dispatch(removeArticle({ news, email, token }));
  };

  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift ${
        featured ? "lg:grid lg:grid-cols-5" : ""
      }`}
    >
      <div
        className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-ink to-primary/60 ${
          featured ? "lg:col-span-3 lg:aspect-auto lg:min-h-[24rem]" : ""
        }`}
      >
        {news.image && !imageFailed && (
          <img
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            src={news.image}
            alt=""
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <div
        className={`flex min-w-0 flex-1 flex-col p-5 ${
          featured ? "lg:col-span-2 lg:justify-center lg:p-10" : ""
        }`}
      >
        <span className="eyebrow truncate">{news.source.name}</span>
        <h3
          className={`mt-2 break-words font-semibold leading-snug line-clamp-3 ${
            featured ? "text-xl sm:text-2xl lg:text-3xl lg:line-clamp-4" : "text-lg"
          }`}
        >
          {/* the ::after overlay makes the whole card clickable */}
          <a
            href={news.url}
            target="_blank"
            rel="noreferrer"
            onClick={openReader}
            title={news.title}
            className="after:absolute after:inset-0"
          >
            {news.title}
          </a>
        </h3>
        <p
          className={`mt-3 break-words text-sm leading-relaxed text-ink/60 line-clamp-3 ${
            featured ? "lg:text-base" : ""
          }`}
        >
          {news.description}
        </p>
        <time
          className={`mt-auto pt-4 text-xs text-ink/45 ${
            featured ? "lg:mt-4" : ""
          }`}
        >
          {formatDate(news.publishedAt)}
        </time>
      </div>
      {token && (
        <button
          type="button"
          onClick={toggleSave}
          aria-label={isFav ? "Remove from saved articles" : "Save article"}
          aria-pressed={!!isFav}
          className="absolute right-3 top-3 z-[1] flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow backdrop-blur transition hover:scale-110"
        >
          <FontAwesomeIcon
            className={isFav ? "text-amber-500" : ""}
            icon={isFav ? faStar : faRegularStar}
          />
        </button>
      )}
      {isReading && (
        <ArticleReader
          news={news}
          date={formatDate(news.publishedAt)}
          canSave={!!token}
          isFav={isFav}
          onToggleSave={toggleSave}
          onClose={() => navigate(-1)}
        />
      )}
    </article>
  );
};

export default NewsCard;
