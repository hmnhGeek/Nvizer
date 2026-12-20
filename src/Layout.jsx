import React from "react";
import Header from "./components/Header/Header";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const Layout = () => {
  return (
    <>
      <Toaster
        toastOptions={{
          style: {
            background: "rgb(var(--surface))",
            color: "rgb(var(--ink))",
          },
        }}
      />
      <Header />
      <Outlet />
    </>
  );
};

export default Layout;
