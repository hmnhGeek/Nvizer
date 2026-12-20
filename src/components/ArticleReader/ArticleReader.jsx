import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as faRegularStar } from "@fortawesome/free-regular-svg-icons";
import { faArrowUpRightFromSquare, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// The news API cuts the article text short and appends e.g. "... [1033 chars]"
const previewParagraphs = (content = "") =>
  content
    .replace(/\s*\[\+?\d+ chars\]\s*$/, "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

const ArticleReader = ({ news, date, canSave, isFav, onToggleSave, onClose }) => {
  const dialogRef = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef(null);

  // play the slide-out before actually closing
  const close = () => {
    if (closeTimer.current) return;
    setClosing(true);
    closeTimer.current = setTimeout(onClose, 220);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(closeTimer.current);
      document.body.style.overflow = overflow;
      dialog.close();
    };
  }, []);

  const paragraphs = previewParagraphs(news.content);
  // the text often opens with the summary, so don't print it twice
  // (compare letters and digits only: punctuation differs between the two)
  const plain = (text = "") => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const repeatsSummary = plain(paragraphs[0]).startsWith(
    plain(news.description).slice(0, 60)
  );

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="reader-title"
      data-closing={closing || undefined}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      // a click on the dimmed backdrop lands on the dialog element itself
      onClick={(e) => e.target === e.currentTarget && close()}
      className={`m-0 ml-auto h-[100dvh] max-h-none w-full max-w-full bg-paper p-0 text-ink backdrop:bg-night/60 dark:backdrop:bg-black/75 backdrop:backdrop-blur-sm sm:max-w-2xl sm:shadow-lift ${
        closing ? "motion-safe:animate-slide-out" : "motion-safe:animate-slide-in"
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-ink/5 px-4 py-3 sm:px-8">
          <button type="button" onClick={close} className="btn-secondary" autoFocus>
            <FontAwesomeIcon icon={faXmark} /> Close
          </button>
          {canSave && (
            <button
              type="button"
              onClick={onToggleSave}
              aria-pressed={!!isFav}
              className="btn-secondary"
            >
              <FontAwesomeIcon
                className={isFav ? "text-amber-500" : ""}
                icon={isFav ? faStar : faRegularStar}
              />
              {isFav ? "Saved" : "Save"}
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <article className="mx-auto max-w-xl break-words px-5 py-8 sm:px-8">
            <p className="eyebrow border-b-4 border-double border-ink/80 dark:border-primary/60 pb-3 text-center">
              {news.source.name}
            </p>
            <h2 id="reader-title" className="mt-6 text-center font-news text-3xl font-black leading-[1.15] sm:text-4xl">
              {news.title}
            </h2>
            <time className="mt-4 block border-y border-ink/20 py-2 text-center text-xs italic text-ink/50">{date}</time>
            {news.image && !imageFailed && (
              <img
                className="mt-6 w-full object-cover"
                src={news.image}
                alt=""
                onError={() => setImageFailed(true)}
              />
            )}
            {!repeatsSummary && (
              <p className="mt-6 font-body-serif text-xl italic leading-relaxed">
                {news.description}
              </p>
            )}
            {paragraphs.map((text, index) => (
              <p key={index} className={`mt-4 font-body-serif text-lg leading-8 text-ink/85 ${
                index === 0
                  ? "first-letter:float-left first-letter:mr-2 first-letter:font-news first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85]"
                  : ""
              }`}>
                {text}
              </p>
            ))}
            <div className="mt-8 border-y border-ink/20 py-6 text-center">
              <p className="text-sm text-ink/60">
                This is a preview. The full story is on {news.source.name}.
              </p>
              <a
                href={news.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-4"
              >
                Read full story <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </dialog>,
    document.body
  );
};

export default ArticleReader;
