import React, { useEffect, useState } from "react";
import authApi from "../../Api/authApi";
import toast from "react-hot-toast";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const NewsSearchBar = (props) => {
  const [searchValue, setSearchValue] = useState("");
  const {
    parentSearchResultsStateSetter,
    searchQuerySetter,
    clearSearch,
    clearSearchSetter,
  } = props;

  const beginSearch = () => {
    clearSearchSetter(false);

    if (searchValue.trim() !== "") {
      toast.promise(
        authApi
          .get("/news/search", { params: { q: searchValue } })
          .then((response) => {
            if (response.data.articles.length === 0) {
              throw new Error("No results found");
            }
            parentSearchResultsStateSetter(response.data.articles);
            searchQuerySetter(searchValue);
          })
          .catch((e) => {
            console.log(e);
            throw e;
          }),
        {
          loading: "Searching! please wait...",
          success: `Results found for "${searchValue}".`,
          error: `Could not find any results for "${searchValue}".`,
        }
      );
    } else {
      toast.error("Please enter valid keyword for search.");
    }
  };

  useEffect(() => {
    if (clearSearch) {
      setSearchValue("");
      parentSearchResultsStateSetter([]);
      searchQuerySetter("");
    }
  }, [
    clearSearch,
    setSearchValue,
    parentSearchResultsStateSetter,
    searchQuerySetter,
  ]);

  return (
    <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-white p-1.5 pl-5 shadow-card transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
      <FontAwesomeIcon className="text-ink/40" icon={faMagnifyingGlass} />
      <input
        type="text"
        aria-label="Search for news"
        className="w-full min-w-0 bg-transparent py-2 text-sm focus:outline-none sm:text-base"
        placeholder="Search for news..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <button onClick={beginSearch} className="btn-primary">
        Search
      </button>
    </div>
  );
};

export default NewsSearchBar;
