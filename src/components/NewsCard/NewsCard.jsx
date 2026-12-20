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

const VARIANTS = {
  lead: {
    image: "aspect-[16/10]",
    kicker: "text-center",
    title: "text-center text-3xl leading-[1.1] line-clamp-4 sm:text-4xl xl:text-5xl",
    text: "text-base leading-7 line-clamp-5 sm:text-lg sm:leading-8 first-letter:float-left first-letter:mr-2 first-letter:font-news first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-ink",
  },
  side: {
    image: "aspect-[3/2]",
    kicker: "",
    title: "text-xl leading-snug line-clamp-3",
    text: "text-sm leading-6 line-clamp-3",
  },
  brief: {
    image: null,
    kicker: "",
    title: "pr-10 text-lg leading-snug line-clamp-3",
    text: "text-sm leading-6 line-clamp-2",
  },
  column: {
    image: "aspect-[3/2]",
    kicker: "",
    title: "text-xl leading-snug line-clamp-3",
    text: "text-sm leading-6 line-clamp-4",
  },
};

const NewsCard = ({ news, isFavourite = false, variant = "column" }) => {
  const token = useSelector((state) => state.auth.token);
  const email = useSelector((state) => state.auth.username);

  // update the isFav as soon as it changes
  const [isFav, setIsFav] = useState(isFavourite);
  useEffect(() => setIsFav(isFavourite), [isFavourite]);
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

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

  const style = VARIANTS[variant];

  return (
    <article className="group relative flex h-full min-w-0 flex-col">
      {style.image && news.image && !imageFailed && (
        <div className={`mb-4 overflow-hidden bg-ink/5 ${style.image}`}>
          <img
            className={`h-full w-full object-cover grayscale-[35%] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0 dark:brightness-[.85] dark:group-hover:brightness-110 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            src={news.image}
            alt=""
            onError={() => setImageFailed(true)}
          />
        </div>
      )}
      <span
        className={`truncate text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary ${style.kicker}`}
      >
        {news.source.name}
      </span>
      <h3 className={`mt-2 break-words font-news font-bold ${style.title}`}>
        {/* the ::after overlay makes the whole card clickable */}
        <a
          href={news.url}
          target="_blank"
          rel="noreferrer"
          onClick={openReader}
          title={news.title}
          className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {news.title}
        </a>
      </h3>
      <p className={`mt-3 break-words font-body-serif text-ink/70 ${style.text}`}>
        {news.description}
      </p>
      <time className={`mt-3 text-xs italic text-ink/45 ${style.kicker}`}>
        {formatDate(news.publishedAt)}
      </time>
      {token && (
        <button
          type="button"
          onClick={toggleSave}
          aria-label={isFav ? "Remove from saved articles" : "Save article"}
          aria-pressed={!!isFav}
          className={`absolute z-[1] flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-ink shadow transition hover:scale-110 ${
            variant === "brief" ? "right-0 top-4" : "right-2 top-2"
          }`}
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
