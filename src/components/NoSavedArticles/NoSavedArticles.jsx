import React from "react";
import { useNavigate } from "react-router-dom";
import nothing from "../../images/nothing.png";

const NoSavedArticles = () => {
  const navigate = useNavigate();

  const goToHomePage = () => {
    navigate("/top-headlines/general");
  };

  return (
    <div className="flex min-h-[calc(100vh-74px)] items-center justify-center px-4 py-8">
      <div className="panel flex w-full max-w-md flex-col overflow-hidden">
        <div className="relative">
          <img
            src={nothing}
            alt="No Favourites"
            className="h-48 w-full object-cover md:h-64"
          />
        </div>
        <div className="flex flex-col justify-center p-6 text-center sm:p-10">
          <span className="mb-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">No Favourites Yet</span>
          <span className="mb-2 text-sm text-ink/60">
            You have not added any articles to your favourites yet.
          </span>
          <p className="mb-8 text-sm text-ink/60">
            Start exploring and add some articles to your favourites!
          </p>
          <button
            onClick={goToHomePage}
            className="btn-primary w-full py-3"
          >
            Explore News!
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoSavedArticles;
