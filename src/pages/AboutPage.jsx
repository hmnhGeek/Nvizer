import {
  faArrowUpRightFromSquare,
  faBookOpen,
  faLayerGroup,
  faMagnifyingGlass,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../images/logo-mark.svg";

const features = [
  {
    icon: faLayerGroup,
    title: "Headlines by topic",
    text: "Nine categories, from world and business to science and health.",
  },
  {
    icon: faMagnifyingGlass,
    title: "Search",
    text: "Look up stories on any subject by keyword.",
  },
  {
    icon: faBookOpen,
    title: "Reader view",
    text: "Preview a story inside the app, then continue at the publisher.",
  },
  {
    icon: faStar,
    title: "Saved articles",
    text: "Sign in and tap the star to keep a story for later.",
  },
];

const AboutPage = () => (
  <div className="page pb-16 pt-8 sm:pt-12">
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-night via-night to-[#3238f2] dark:from-[#17161a] dark:via-[#17161a] dark:to-[#4a3b1f] px-6 py-12 text-center text-white shadow-lift sm:px-12 sm:py-16">
      <img src={logo} alt="" className="mx-auto h-16 w-16 rounded-2xl ring-1 ring-white/20" />
      <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">About Nvizer</h1>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
        Nvizer is a news app that brings headlines from many publishers into one
        calm, readable place, on your phone or your desktop.
      </p>
      <NavLink to="/top-headlines/general" className="btn mt-8 bg-white text-night hover:bg-white/90">
        Explore headlines
      </NavLink>
    </section>

    <section className="mt-12">
      <p className="eyebrow">What you can do</p>
      <h2 className="mt-1 text-2xl font-semibold">Features</h2>
      <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon, title, text }) => (
          <li key={title} className="rounded-2xl border border-ink/5 bg-surface p-6 shadow-card">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FontAwesomeIcon icon={icon} />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
          </li>
        ))}
      </ul>
    </section>

    <section className="panel mt-12 flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
      <div className="min-w-0">
        <p className="eyebrow">Credits</p>
        <h2 className="mt-1 text-2xl font-semibold">Himanshu Sharma</h2>
        <p className="mt-2 text-sm leading-7 text-ink/60">
          Software Engineer. Creator and developer of Nvizer.
        </p>
        <p className="mt-2 text-xs text-ink/45">
          News stories and images belong to their publishers.
        </p>
      </div>
      <a
        href="https://hmnhgeek.github.io/"
        target="_blank"
        rel="noreferrer"
        className="btn-primary"
      >
        View portfolio <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
      </a>
    </section>
  </div>
);

export default AboutPage;
