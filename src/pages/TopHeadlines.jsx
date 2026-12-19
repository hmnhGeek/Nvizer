import React from "react";
import SecondaryHeader from "../components/TopHeadlines/SecondaryHeader/SecondaryHeader";
import { Outlet } from "react-router-dom";

const TopHeadlines = () => {
  return (
    <>
      <SecondaryHeader />
      <Outlet />
    </>
  );
};

export default TopHeadlines;
