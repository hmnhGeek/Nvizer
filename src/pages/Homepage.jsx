import React, { useState } from "react";
import SourcesSlider from "../components/SourcesSlider/SourcesSlider";
import HomeHeadlines from "../components/HomeHeadlines/HomeHeadlines";
import NewsSearchBar from "../components/HomeHeadlines/NewsSearchBar";
import NewsGrid from "../components/NewsGrid/NewsGrid";
import SectionTitle from "../components/NewsGrid/SectionTitle";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Homepage = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [clearSearch, setClearSearch] = useState(false);

  const clearSearchFn = (e) => {
    e.preventDefault();
    setClearSearch(true);
  };

  return (
    <>
      <div className="page pt-8 sm:pt-12">
        <div className="mx-auto max-w-2xl">
          <NewsSearchBar
            parentSearchResultsStateSetter={setSearchResults}
            searchQuerySetter={setSearchQuery}
            clearSearch={clearSearch}
            clearSearchSetter={setClearSearch}
          />
        </div>
      </div>
      {searchResults.length === 0 ? (
        <HomeHeadlines />
      ) : (
        <section className="page">
          <SectionTitle
            eyebrow="Search results"
            title={`Showing results for “${searchQuery}”`}
          >
            <button onClick={clearSearchFn} className="btn-secondary">
              <FontAwesomeIcon icon={faXmark} /> Clear
            </button>
          </SectionTitle>
          <NewsGrid articles={searchResults} />
        </section>
      )}
    </>
  );
};

export default Homepage;
