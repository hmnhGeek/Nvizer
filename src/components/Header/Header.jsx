import {
  faBars,
  faRightFromBracket,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../../images/logo-mark.svg";
import { useDispatch, useSelector } from "react-redux";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import ProfileDropdown from "./ProfileDropdown";
import { oauthLogout } from "../../redux/actions/authActions";

function Header(props) {
  const [hamMenu, setHamMenu] = useState("hidden");
  const location = useLocation();
  const isTopHeadlinesActive = location.pathname.startsWith("/top-headlines");
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);
  const email = useSelector((state) => state.auth.username);
  const dispatch = useDispatch();

  return (
    <>
    <header className="sticky top-0 z-20 border-b border-ink/5 bg-white/85 backdrop-blur">
    <nav className="page flex h-[73px] items-center justify-between gap-4">
      <NavLink to="/" id="brand" className="flex gap-2 items-center">
        <img
          src={logo}
          alt="brand-logo"
          className="h-11 w-11"
        />
        <span className="text-xl font-semibold font-display tracking-tight">Nvizer</span>
      </NavLink>
      <div className="hidden md:flex gap-8">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `nav-link ${isActive ? "!text-primary" : ""}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/top-headlines/general"
          className={() =>
            `nav-link ${isTopHeadlinesActive ? "!text-primary" : ""}`
          }
        >
          Top Headlines
        </NavLink>
        {token && (
          <NavLink
            to="/favourites"
            className={({ isActive }) =>
              `nav-link ${isActive ? "!text-primary" : ""}`
            }
          >
            Saved Articles
          </NavLink>
        )}
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `nav-link ${isActive ? "!text-primary" : ""}`
          }
        >
          About
        </NavLink>
        {/* <NavLink
          to="/weather"
          className={({ isActive }) =>
            `nav-link ${isActive ? "!text-primary" : ""}`
          }
        >
          Weather
        </NavLink> */}
      </div>
      <div className="flex gap-2">
        {!token ? (
          <>
            <button
              onClick={() => navigate("/login")}
              className="btn-secondary !hidden md:!inline-flex"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="btn-primary !hidden md:!inline-flex"
            >
              Sign Up
            </button>
          </>
        ) : (
          <div className="hidden md:block min-w-0">
            <ProfileDropdown />
          </div>
        )}
      </div>
      <button
        className="flex h-10 w-10 items-center justify-center md:hidden"
        aria-label="Open menu"
        onClick={() => setHamMenu("")}
      >
        <FontAwesomeIcon className="text-gray-600" icon={faBars} />
      </button>
    </nav>
    </header>

      <div
        className={`fixed inset-0 z-30 overflow-y-auto bg-white p-4 md:hidden ${hamMenu}`}
      >
        <div className="flex justify-between">
          <NavLink
            to="/"
            onClick={() => setHamMenu("hidden")}
            id="brand"
            className="flex gap-2 items-center"
          >
            {/* <img className="h-11 w-11" /> */}
            <img
              src={logo}
              alt="brand-logo"
              className="h-11 w-11"
            />
            <span className="text-xl font-semibold font-display tracking-tight">Nvizer</span>
          </NavLink>
          <button
            className="flex md:hidden"
            onClick={() => setHamMenu("hidden")}
          >
            <FontAwesomeIcon className="text-gray-600" icon={faXmark} />
          </button>
        </div>
        <div className="mt-6">
          <NavLink
            to="/"
            onClick={() => setHamMenu("hidden")}
            className={({ isActive }) =>
              `font-medium m-3 p-3 ${
                isActive ? "text-primary" : ""
              } hover:bg-gray-50 block rounded-lg`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/top-headlines/general"
            onClick={() => setHamMenu("hidden")}
            className={() =>
              `font-medium m-3 p-3 ${
                isTopHeadlinesActive ? "text-primary" : ""
              } hover:bg-gray-50 block rounded-lg`
            }
          >
            Top Headlines
          </NavLink>
          {token && (
            <NavLink
              to="/favourites"
              onClick={() => setHamMenu("hidden")}
              className={({ isActive }) =>
                `font-medium m-3 p-3 ${
                  isActive ? "text-primary" : ""
                } hover:bg-gray-50 block rounded-lg`
              }
            >
              Saved Articles
            </NavLink>
          )}
          <NavLink
            to="/about"
            onClick={() => setHamMenu("hidden")}
            className={({ isActive }) =>
              `font-medium m-3 p-3 ${
                isActive ? "text-primary" : ""
              } hover:bg-gray-50 block rounded-lg`
            }
          >
            About
          </NavLink>
          {/* <a
            href="#"
            className="font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg"
          >
            Weather
          </a> */}
        </div>
        <div className="h-[1px] bg-gray-300"></div>
        {!token && (
          <button
            onClick={() => {
              navigate("/login");
              setHamMenu("hidden");
            }}
            className="mt-6 w-full flex gap-2 items-center px-6 py-4 rounded-lg hover:bg-gray-50"
          >
            Login
          </button>
        )}
        {!token && (
          <button
            onClick={() => {
              navigate("/signup");
              setHamMenu("hidden");
            }}
            className="mt-2 w-full flex gap-2 items-center px-6 py-4 rounded-lg hover:bg-gray-50"
          >
            Sign Up
          </button>
        )}
        {token && (
          <div>
            <div className="mt-2 w-full flex gap-2 items-center px-6 py-4 rounded-lg hover:bg-gray-50">
              <FontAwesomeIcon icon={faUser} /> &nbsp;
              <span className="min-w-0 break-all">{email}</span>
            </div>
            <div className="mt-6 px-6 w-full flex gap-0 items-center rounded-lg hover:bg-gray-50">
              <button
                onClick={() => {
                  dispatch(oauthLogout(token));
                  setHamMenu("hidden");
                }}
                className="w-full flex gap-2 items-center rounded-lg hover:bg-gray-50 hover:text-red-600"
              >
                <FontAwesomeIcon icon={faRightFromBracket} /> &nbsp; Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Header;
