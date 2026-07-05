import { useEffect } from "react";

import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import {
  Box,
  CssBaseline,
} from "@mui/material";

import {
  ToastContainer,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

const COLORS = {
  background: "#02050d",
  backgroundSoft: "#080b12",
  white: "#ffffff",
  accent: "#38bdf8",
  accentBright: "#00e5ff",
  purple: "#8b5cf6",
};

/**
 * Central portfolio configuration used for URL validation,
 * document titles, and ordered section rendering.
 *
 * Home and About provide their own section IDs. The remaining pages
 * receive their section IDs from App so the Navbar can locate them.
 */
const PORTFOLIO_SECTIONS = [
  {
    id: "home",
    label: "Home",
    path: "/",
    Component: Home,
    componentProvidesSectionId: true,
  },
  {
    id: "about",
    label: "About",
    path: "/about",
    Component: About,
    componentProvidesSectionId: true,
  },
  {
    id: "skills",
    label: "Skills",
    path: "/skills",
    Component: Skills,
    componentProvidesSectionId: false,
  },
  {
    id: "projects",
    label: "Projects",
    path: "/projects",
    Component: Projects,
    componentProvidesSectionId: false,
  },
  {
    id: "experience",
    label: "Experience",
    path: "/experience",
    Component: Experience,
    componentProvidesSectionId: false,
  },
  {
    id: "services",
    label: "Services",
    path: "/services",
    Component: Services,
    componentProvidesSectionId: false,
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    Component: Contact,
    componentProvidesSectionId: false,
  },
];

const SECTION_BY_PATH = new Map(
  PORTFOLIO_SECTIONS.map((section) => [
    section.path,
    section,
  ]),
);

/**
 * Normalizes trailing slashes so "/about" and "/about/"
 * are treated as the same portfolio route.
 */
function normalizePath(pathname = "/") {
  if (pathname === "/") {
    return "/";
  }

  return pathname.replace(/\/+$/, "") || "/";
}

/**
 * The portfolio renders every page section at once. These empty route
 * elements allow React Router to validate URLs without remounting or
 * conditionally hiding the corresponding page sections.
 */
function EmptyRoute() {
  return null;
}

/**
 * Main application shell for the single-page portfolio.
 */
function App() {
  const location = useLocation();

  const normalizedPath = normalizePath(
    location.pathname,
  );

  const activeSection =
    SECTION_BY_PATH.get(normalizedPath);

  /*
   * The Navbar controls section scrolling, so browser restoration is
   * disabled to prevent it from competing with programmatic navigation.
   */
  useEffect(() => {
    const previousScrollRestoration =
      window.history.scrollRestoration;

    window.history.scrollRestoration =
      "manual";

    return () => {
      window.history.scrollRestoration =
        previousScrollRestoration;
    };
  }, []);

  /*
   * Update the browser-tab title as the active portfolio route changes.
   * Scroll-spy URL updates from the Navbar are reflected here as well.
   */
  useEffect(() => {
    if (!activeSection) {
      return;
    }

    document.title =
      activeSection.id === "home"
        ? "Hassan | Full Stack Developer"
        : `${activeSection.label} | Hassan.dev`;
  }, [activeSection]);

  return (
    <>
      <CssBaseline enableColorScheme />

      {/* Visible only when focused with the keyboard. */}
      <Box
        component="a"
        href="#portfolio-main"
        sx={{
          position: "fixed",

          top: 10,
          left: 12,

          zIndex: 2000,

          px: 2,
          py: 1.1,

          color: "#061018",
          textDecoration: "none",

          borderRadius: "10px",

          backgroundColor: COLORS.accent,

          boxShadow:
            "0 12px 30px rgba(0, 0, 0, 0.4)",

          fontSize: "0.88rem",
          fontWeight: 700,

          transform:
            "translateY(calc(-100% - 24px))",

          transition: "transform 180ms ease",

          "&:focus": {
            transform: "translateY(0)",
          },

          "&:focus-visible": {
            outline:
              "3px solid rgba(255, 255, 255, 0.85)",

            outlineOffset: 3,

            transform: "translateY(0)",
          },

          "@media (prefers-reduced-motion: reduce)": {
            transition: "none",
          },
        }}
      >
        Skip to portfolio content
      </Box>

      <Box
        className="app-shell"
        sx={{
          width: "100%",

          minHeight: "100vh",

          overflowX: "hidden",

          color: COLORS.white,
          backgroundColor: COLORS.background,

          "@supports (min-height: 100dvh)": {
            minHeight: "100dvh",
          },

          "@supports (overflow: clip)": {
            overflowX: "clip",
          },

          "@media (prefers-reduced-motion: reduce)": {
            scrollBehavior: "auto",
          },
        }}
      >
        <Navbar />

        {/*
         * All page sections remain mounted. Routes validate the URL and
         * redirect unknown paths while Navbar handles section scrolling.
         */}
        <Routes>
          {PORTFOLIO_SECTIONS.map(
            ({ path }) => (
              <Route
                key={path}
                path={path}
                element={<EmptyRoute />}
              />
            ),
          )}

          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />
        </Routes>

        <Box
          component="main"
          id="portfolio-main"
          tabIndex={-1}
          sx={{
            width: "100%",
            minWidth: 0,

            m: 0,
            p: 0,

            overflowX: "hidden",

            outline: "none",

            "@supports (overflow: clip)": {
              overflowX: "clip",
            },
          }}
        >
          {PORTFOLIO_SECTIONS.map(
            ({
              id,
              label,
              Component,
              componentProvidesSectionId,
            }) => {
              /*
               * Home and About already render semantic sections with their
               * own IDs. Other pages use this wrapper as their section.
               */
              const wrapperProps =
                componentProvidesSectionId
                  ? {
                      component: "div",
                    }
                  : {
                      id,
                      component: "section",
                      "aria-label":
                        `${label} section`,
                    };

              return (
                <Box
                  key={id}
                  {...wrapperProps}
                  data-portfolio-section={id}
                  sx={{
                    width: "100%",
                    minWidth: 0,

                    m: 0,
                    p: 0,

                    scrollMarginTop: {
                      xs: "90px",
                      sm: "96px",
                      md: "102px",
                    },
                  }}
                >
                  <Component />
                </Box>
              );
            },
          )}
        </Box>
      </Box>

      {/*
       * Global contact-form notifications. Positioning accounts for the
       * fixed navbar and remains usable on narrow mobile screens.
       */}
      <ToastContainer
        position="top-right"
        autoClose={5500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        draggable
        limit={3}
        theme="dark"
        role="alert"
        style={{
          top:
            "calc(94px + max(12px, env(safe-area-inset-top, 0px)))",

          right: 12,
          left: "auto",

          width:
            "min(calc(100vw - 24px), 390px)",

          zIndex: 1600,
        }}
        toastStyle={{
          minHeight: 64,

          marginBottom: 12,

          color: COLORS.white,

          border:
            "1px solid rgba(56, 189, 248, 0.24)",

          borderRadius: "14px",

          background:
            "linear-gradient(145deg, rgba(16, 20, 38, 0.98), rgba(7, 12, 27, 0.99))",

          boxShadow:
            "0 20px 55px rgba(0, 0, 0, 0.48)",

          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",

          fontSize: "0.9rem",
          lineHeight: 1.5,
        }}
        progressStyle={{
          background:
            "linear-gradient(90deg, #38bdf8, #00e5ff, #8b5cf6)",
        }}
      />
    </>
  );
}

export default App;