import React from "react";
import { useNavigate } from "react-router-dom";
import illustration from "../../images/empty-saved.svg";
import SectionTitle from "../NewsGrid/SectionTitle";

const NoSavedArticles = () => {
  const navigate = useNavigate();

  const goToHomePage = () => {
    navigate("/top-headlines/general");
  };

  return (
    <section className="page">
      <SectionTitle eyebrow="Your library" title="Saved articles" />
      <div className="panel mx-auto flex w-full max-w-md flex-col overflow-hidden sm:mt-4">
        <img src={illustration} alt="" className="aspect-[2/1] w-full object-cover" />
        <div className="p-6 text-center sm:p-10">
          <h2 className="text-2xl font-semibold">Nothing saved yet</h2>
          <p className="mb-8 mt-3 text-sm text-ink/60">
            Tap the star on any story to keep it here.
          </p>
          <button onClick={goToHomePage} className="btn-primary w-full py-3">
            Explore News!
          </button>
        </div>
      </div>
    </section>
  );
};

export default NoSavedArticles;
