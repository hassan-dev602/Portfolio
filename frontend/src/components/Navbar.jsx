import { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  AppBar,
  Box,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import useScrollTrigger from "@mui/material/useScrollTrigger";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import TimelineRoundedIcon from "@mui/icons-material/TimelineRounded";
import DesignServicesRoundedIcon from "@mui/icons-material/DesignServicesRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

import {
  Link as RouterLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

const COLORS = {
  accent: "#38bdf8",
  white: "#ffffff",
  muted: "#94a3b8",
  drawer: "#000000",
};

const NAVBAR_HEIGHT = {
  xs: 82,
  sm: 88,
  md: 94,
};

const FOCUS_RING = "0 0 0 3px rgba(56, 189, 248, 0.32)";
const SCROLL_RETRY_LIMIT = 30;

export const NAV_ITEMS = [
  {
    id: "home",
    label: "Home",
    path: "/",
    Icon: HomeRoundedIcon,
  },
  {
    id: "about",
    label: "About",
    path: "/about",
    Icon: PersonOutlineRoundedIcon,
  },
  {
    id: "skills",
    label: "Skills",
    path: "/skills",
    Icon: CodeRoundedIcon,
  },
  {
    id: "projects",
    label: "Projects",
    path: "/projects",
    Icon: WorkOutlineRoundedIcon,
  },
  {
    id: "experience",
    label: "Experience",
    path: "/experience",
    Icon: TimelineRoundedIcon,
  },
  {
    id: "services",
    label: "Services",
    path: "/services",
    Icon: DesignServicesRoundedIcon,
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    Icon: MailOutlineRoundedIcon,
  },
];

const SOCIAL_LINKS = [
  {
    label: "Open GitHub profile in a new tab",
    href: "https://github.com/hassan-dev602",
    Icon: GitHubIcon,
  },
  {
    label: "Open LinkedIn profile in a new tab",
    href: "https://www.linkedin.com/in/muhammad-hassan-hashmi",
    Icon: LinkedInIcon,
  },
];

/**
 * Normalizes route paths so values such as "/about" and "/about/"
 * are treated as the same navigation destination.
 */
const normalizePath = (pathname = "/") => {
  if (pathname === "/") {
    return "/";
  }

  return pathname.replace(/\/+$/, "") || "/";
};

const PATH_TO_ITEM = new Map(
  NAV_ITEMS.map((item) => [normalizePath(item.path), item]),
);

const ID_TO_PATH = new Map(
  NAV_ITEMS.map((item) => [item.id, item.path]),
);

const getItemFromPath = (pathname) =>
  PATH_TO_ITEM.get(normalizePath(pathname));

const toolbarHeightSx = {
  minHeight: {
    xs: `${NAVBAR_HEIGHT.xs}px !important`,
    sm: `${NAVBAR_HEIGHT.sm}px !important`,
    md: `${NAVBAR_HEIGHT.md}px !important`,
  },
};

const reducedMotionSx = {
  "@media (prefers-reduced-motion: reduce)": {
    "&, & *": {
      animation: "none !important",
      transition: "none !important",
    },
  },
};

const focusVisibleSx = {
  outline: "none",

  "&:focus-visible, &.Mui-focusVisible": {
    boxShadow: FOCUS_RING,
  },
};

const getDesktopLinkSx = (isActive) => ({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  minHeight: 46,

  px: {
    lg: 1,
    xl: 1.25,
  },

  color: isActive ? COLORS.accent : COLORS.white,
  textDecoration: "none",

  fontSize: {
    lg: "0.96rem",
    xl: "1.05rem",
  },

  fontWeight: isActive ? 800 : 700,
  lineHeight: 1,
  letterSpacing: "0.015em",
  whiteSpace: "nowrap",

  opacity: isActive ? 1 : 0.94,

  borderRadius: 2,

  backgroundColor: isActive
    ? "rgba(56, 189, 248, 0.11)"
    : "transparent",

  transition:
    "color 180ms ease, opacity 180ms ease, transform 180ms ease, background-color 180ms ease",

  ...focusVisibleSx,

  "&::after": {
    content: '""',
    position: "absolute",
    right: 10,
    bottom: 2,
    left: 10,

    height: 3,
    borderRadius: 999,

    backgroundColor: COLORS.accent,
    boxShadow: "0 0 12px rgba(56, 189, 248, 0.75)",

    transform: isActive ? "scaleX(1)" : "scaleX(0)",
    transformOrigin: "center",

    transition: "transform 200ms ease",
  },

  "&:hover": {
    color: COLORS.accent,
    opacity: 1,

    backgroundColor: "rgba(56, 189, 248, 0.09)",
    transform: "translateY(-1px)",
  },

  "&:hover::after, &:focus-visible::after": {
    transform: "scaleX(1)",
  },
});

const socialButtonSx = {
  width: 42,
  height: 42,

  color: COLORS.white,

  border: "1px solid rgba(255, 255, 255, 0.1)",
  backgroundColor: "rgba(255, 255, 255, 0.04)",

  transition:
    "color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease",

  ...focusVisibleSx,

  "&:hover": {
    color: COLORS.accent,

    borderColor: "rgba(56, 189, 248, 0.35)",
    backgroundColor: "rgba(56, 189, 248, 0.1)",

    transform: "translateY(-2px)",
  },
};

/**
 * Displays the portfolio identity consistently inside both
 * the desktop navbar and the mobile navigation drawer.
 */
const Branding = memo(function Branding({
  onNavigate,
  compact = false,
}) {
  return (
    <Box
      component={RouterLink}
      to="/"
      onClick={(event) => onNavigate(event, NAV_ITEMS[0])}
      aria-label="Go to the Home section"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        minWidth: 0,

        color: COLORS.white,
        textDecoration: "none",

        borderRadius: 2,

        ...focusVisibleSx,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          display: "grid",
          placeItems: "center",
          flexShrink: 0,

          width: compact
            ? 40
            : {
                xs: 38,
                sm: 45,
              },

          height: compact
            ? 40
            : {
                xs: 38,
                sm: 45,
              },

          mr: compact
            ? 1.15
            : {
                xs: 0.9,
                sm: 1.35,
              },

          color: COLORS.accent,

          border: "1px solid rgba(56, 189, 248, 0.3)",
          borderRadius: 2,

          background:
            "linear-gradient(145deg, rgba(56, 189, 248, 0.16), rgba(56, 189, 248, 0.025))",

          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 8px 24px rgba(0, 0, 0, 0.3)",

          fontFamily:
            '"SFMono-Regular", Consolas, "Liberation Mono", monospace',

          fontSize: compact
            ? "0.85rem"
            : {
                xs: "0.82rem",
                sm: "1rem",
              },

          fontWeight: 800,
        }}
      >
        {"</>"}
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          component="span"
          sx={{
            display: "block",

            color: COLORS.white,

            fontSize: compact
              ? "1.05rem"
              : {
                  xs: "1rem",
                  sm: "1.22rem",
                },

            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
            whiteSpace: "nowrap",
          }}
        >
          Hassan

          <Box
            component="span"
            sx={{
              color: COLORS.accent,
            }}
          >
            .dev
          </Box>
        </Typography>

        <Typography
          component="span"
          sx={{
            display: compact
              ? "block"
              : {
                  xs: "none",
                  sm: "block",
                },

            mt: 0.35,

            color: COLORS.muted,

            fontSize: compact
              ? "0.69rem"
              : "0.76rem",

            fontWeight: 600,
            lineHeight: 1.15,
            letterSpacing: "0.03em",
            whiteSpace: "nowrap",
          }}
        >
          Full Stack Developer
        </Typography>
      </Box>
    </Box>
  );
});

/**
 * Fixed portfolio navigation with route-aware links, section scrolling,
 * desktop social links, and an accessible mobile drawer.
 */
function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [activeId, setActiveId] = useState(
    getItemFromPath(location.pathname)?.id ?? "home",
  );

  const hasScrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 10,
  });

  /*
   * These refs synchronize section scrolling with React Router while
   * preventing route changes from creating unwanted scrolling loops.
   */
  const currentPathRef = useRef(
    normalizePath(location.pathname),
  );

  const navigationSourceRef = useRef(null);
  const observerNavigationRef = useRef(false);
  const observerSuppressedUntilRef = useRef(0);
  const scrollFrameRef = useRef(null);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const openDrawer = useCallback(() => {
    setDrawerOpen(true);
  }, []);

  const cancelScheduledScroll = useCallback(() => {
    if (scrollFrameRef.current !== null) {
      window.cancelAnimationFrame(scrollFrameRef.current);
      scrollFrameRef.current = null;
    }
  }, []);

  /**
   * Scrolls to a page section while accounting for the fixed navbar.
   * Reduced-motion users receive immediate rather than animated scrolling.
   */
  const scrollToSection = useCallback(
    (sectionId, behavior = "smooth") => {
      const section = document.getElementById(sectionId);

      const prefersReducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const scrollBehavior = prefersReducedMotion
        ? "auto"
        : behavior;

      /*
       * The supplied Home component does not currently expose id="home".
       * Falling back to the page top keeps Home navigation functional.
       */
      if (!section && sectionId === "home") {
        window.scrollTo({
          top: 0,
          behavior: scrollBehavior,
        });

        return true;
      }

      if (!section) {
        return false;
      }

      const navbar =
        document.getElementById("portfolio-navbar");

      const navbarHeight =
        navbar?.offsetHeight ?? NAVBAR_HEIGHT.md;

      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight -
        8;

      window.scrollTo({
        top: Math.max(0, sectionTop),
        behavior: scrollBehavior,
      });

      return true;
    },
    [],
  );

  /**
   * Retries scrolling for several animation frames so route-rendered
   * or lazy-loaded sections can mount before scrolling begins.
   */
  const scheduleSectionScroll = useCallback(
    (sectionId, behavior = "smooth") => {
      cancelScheduledScroll();

      /*
       * Temporarily pause scroll-spy updates so intermediate sections
       * do not replace the intended route during smooth scrolling.
       */
      observerSuppressedUntilRef.current =
        Date.now() +
        (behavior === "auto" ? 500 : 1200);

      let attemptCount = 0;

      const attemptScroll = () => {
        const didScroll = scrollToSection(
          sectionId,
          behavior,
        );

        attemptCount += 1;

        if (
          didScroll ||
          attemptCount >= SCROLL_RETRY_LIMIT
        ) {
          scrollFrameRef.current = null;
          return;
        }

        scrollFrameRef.current =
          window.requestAnimationFrame(attemptScroll);
      };

      scrollFrameRef.current =
        window.requestAnimationFrame(attemptScroll);
    },
    [
      cancelScheduledScroll,
      scrollToSection,
    ],
  );

  /**
   * Handles React Router navigation and same-page section scrolling
   * through one shared event handler.
   */
  const handleNavigation = useCallback(
    (event, item) => {
      event.preventDefault();

      closeDrawer();
      setActiveId(item.id);

      const nextPath = normalizePath(item.path);

      if (currentPathRef.current !== nextPath) {
        navigationSourceRef.current = "navbar";
        currentPathRef.current = nextPath;

        navigate(item.path);
      }

      scheduleSectionScroll(item.id);
    },
    [
      closeDrawer,
      navigate,
      scheduleSectionScroll,
    ],
  );

  /**
   * Synchronizes active navigation state with direct URL visits,
   * browser history navigation, and route changes.
   */
  useEffect(() => {
    const normalizedPath = normalizePath(
      location.pathname,
    );

    const currentItem =
      getItemFromPath(normalizedPath);

    currentPathRef.current = normalizedPath;

    closeDrawer();

    if (!currentItem) {
      return;
    }

    setActiveId(currentItem.id);

    /*
     * Navbar clicks already schedule their own destination scroll,
     * so the route effect should not schedule another one.
     */
    if (
      navigationSourceRef.current === "navbar"
    ) {
      navigationSourceRef.current = null;
      return;
    }

    /*
     * Scroll-spy route replacements should update the URL without
     * forcing the page to scroll again.
     */
    if (observerNavigationRef.current) {
      observerNavigationRef.current = false;
      return;
    }

    scheduleSectionScroll(
      currentItem.id,
      location.key === "default"
        ? "auto"
        : "smooth",
    );
  }, [
    closeDrawer,
    location.key,
    location.pathname,
    scheduleSectionScroll,
  ]);

  /**
   * Observes visible page sections and synchronizes the active
   * navigation link and browser URL while the user scrolls.
   */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    let observer = null;
    let setupFrame = null;
    let setupAttemptCount = 0;
    let topScrollFrame = null;

    const syncActiveSection = (sectionId) => {
      setActiveId((previousId) =>
        previousId === sectionId
          ? previousId
          : sectionId,
      );

      const relatedPath =
        ID_TO_PATH.get(sectionId);

      const normalizedRelatedPath =
        normalizePath(relatedPath);

      if (
        relatedPath &&
        currentPathRef.current !==
          normalizedRelatedPath
      ) {
        observerNavigationRef.current = true;
        currentPathRef.current =
          normalizedRelatedPath;

        navigate(relatedPath, {
          replace: true,
        });
      }
    };

    const setupObserver = () => {
      const sections = NAV_ITEMS.map(({ id }) =>
        document.getElementById(id),
      ).filter(Boolean);

      setupAttemptCount += 1;

      /*
       * Sections can be mounted immediately after the navbar,
       * particularly when routes or lazy components are involved.
       */
      if (!sections.length) {
        if (
          setupAttemptCount <
          SCROLL_RETRY_LIMIT
        ) {
          setupFrame =
            window.requestAnimationFrame(
              setupObserver,
            );
        }

        return;
      }

      const visibility = new Map(
        sections.map((section) => [
          section.id,
          0,
        ]),
      );

      const navbarHeight =
        document.getElementById(
          "portfolio-navbar",
        )?.offsetHeight ?? NAVBAR_HEIGHT.md;

      observer = new IntersectionObserver(
        (entries) => {
          if (
            Date.now() <
            observerSuppressedUntilRef.current
          ) {
            return;
          }

          entries.forEach((entry) => {
            visibility.set(
              entry.target.id,
              entry.isIntersecting
                ? entry.intersectionRatio
                : 0,
            );
          });

          /*
           * Treat the top of the document as Home even when the Home
           * section does not currently expose an id attribute.
           */
          if (
            window.scrollY <=
            navbarHeight + 8
          ) {
            syncActiveSection("home");
            return;
          }

          const [
            visibleSectionId,
            visibleRatio,
          ] = [...visibility.entries()].reduce(
            (best, current) =>
              current[1] > best[1]
                ? current
                : best,
            [null, 0],
          );

          if (
            visibleSectionId &&
            visibleRatio > 0
          ) {
            syncActiveSection(
              visibleSectionId,
            );
          }
        },
        {
          rootMargin: `-${navbarHeight}px 0px -55% 0px`,

          threshold: [
            0.05,
            0.15,
            0.3,
            0.5,
            0.75,
          ],
        },
      );

      sections.forEach((section) => {
        observer.observe(section);
      });
    };

    /*
     * This lightweight scroll listener ensures Home becomes active
     * when the user manually returns to the top of the document.
     */
    const handlePageTopScroll = () => {
      if (topScrollFrame !== null) {
        return;
      }

      topScrollFrame =
        window.requestAnimationFrame(() => {
          topScrollFrame = null;

          if (
            Date.now() <
            observerSuppressedUntilRef.current
          ) {
            return;
          }

          const navbarHeight =
            document.getElementById(
              "portfolio-navbar",
            )?.offsetHeight ??
            NAVBAR_HEIGHT.md;

          if (
            window.scrollY <=
            navbarHeight + 8
          ) {
            syncActiveSection("home");
          }
        });
    };

    /*
     * Delay observer setup until the initial page sections have
     * had an opportunity to complete their first render.
     */
    setupFrame =
      window.requestAnimationFrame(
        setupObserver,
      );

    window.addEventListener(
      "scroll",
      handlePageTopScroll,
      {
        passive: true,
      },
    );

    return () => {
      if (setupFrame !== null) {
        window.cancelAnimationFrame(
          setupFrame,
        );
      }

      if (topScrollFrame !== null) {
        window.cancelAnimationFrame(
          topScrollFrame,
        );
      }

      window.removeEventListener(
        "scroll",
        handlePageTopScroll,
      );

      observer?.disconnect();
    };
  }, [navigate]);

  /*
   * Cancel any pending animation-frame callback when the navbar
   * unmounts to avoid updating an unmounted component.
   */
  useEffect(
    () => () => {
      cancelScheduledScroll();
    },
    [cancelScheduledScroll],
  );

  return (
    <>
      <AppBar
        id="portfolio-navbar"
        component="header"
        position="fixed"
        elevation={0}
        sx={(theme) => ({
          /*
           * The temporary mobile drawer remains above the navbar
           * instead of being obscured by it.
           */
          zIndex: theme.zIndex.appBar,

          color: COLORS.white,
          overflow: "hidden",

          backgroundImage: hasScrolled
            ? "linear-gradient(90deg, rgba(4, 7, 13, 0.99), rgba(10, 18, 30, 0.99), rgba(4, 7, 13, 0.99))"
            : "linear-gradient(90deg, rgba(5, 8, 15, 0.97), rgba(11, 19, 31, 0.97), rgba(5, 8, 15, 0.97))",

          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",

          borderBottom:
            "1px solid rgba(56, 189, 248, 0.32)",

          boxShadow: hasScrolled
            ? "0 14px 40px rgba(0, 0, 0, 0.58), inset 0 -1px 0 rgba(255, 255, 255, 0.035)"
            : "0 9px 30px rgba(0, 0, 0, 0.42), inset 0 -1px 0 rgba(255, 255, 255, 0.03)",

          transition:
            "background-image 220ms ease, border-color 220ms ease, box-shadow 220ms ease",

          ...reducedMotionSx,

          "&::after": {
            content: '""',
            position: "absolute",
            right: 0,
            bottom: 0,
            left: 0,

            height: 2,

            background:
              "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.85), transparent)",

            opacity: hasScrolled
              ? 0.9
              : 0.6,

            pointerEvents: "none",
          },
        })}
      >
        <Container
          maxWidth="xl"
          sx={{
            px: {
              xs: 1.5,
              sm: 2.5,
              lg: 3,
            },
          }}
        >
          <Toolbar
            disableGutters
            sx={{
              ...toolbarHeightSx,

              display: "flex",
              alignItems: "center",
              width: "100%",
            }}
          >
            {/* Portfolio branding */}

            <Box
              sx={{
                order: {
                  xs: 2,
                  lg: 1,
                },
                display: "flex",
                alignItems: "center",

                minWidth: 0,
                flexShrink: 0,

                ml: {
                  xs: "auto",
                  lg: 0,
                },
              }}
            >
              <Branding
                onNavigate={handleNavigation}
              />
            </Box>

            {/* Desktop primary navigation */}

            <Box
              component="nav"
              aria-label="Primary portfolio navigation"
              sx={{
                display: {
                  xs: "none",
                  lg: "flex",
                },

                order: 2,

                alignItems: "center",
                justifyContent: "center",

                flex: 1,
                minWidth: 0,

                ml: {
                  lg: 3,
                  xl: 6,
                },

                gap: {
                  lg: 0.7,
                  xl: 1.8,
                },
              }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeId === item.id;

                return (
                  <Box
                    key={item.id}
                    component={RouterLink}
                    to={item.path}
                    onClick={(event) =>
                      handleNavigation(
                        event,
                        item,
                      )
                    }
                    aria-current={
                      isActive
                        ? "page"
                        : undefined
                    }
                    sx={getDesktopLinkSx(
                      isActive,
                    )}
                  >
                    {item.label}
                  </Box>
                );
              })}
            </Box>

            {/* Desktop social links */}

            <Box
              sx={{
                display: {
                  xs: "none",
                  lg: "flex",
                },

                order: 3,

                alignItems: "center",
                flexShrink: 0,

                ml: {
                  lg: 1.5,
                  xl: 3,
                },

                pl: {
                  lg: 1.25,
                  xl: 2,
                },

                gap: 0.8,

                borderLeft:
                  "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {SOCIAL_LINKS.map(
                ({
                  label,
                  href,
                  Icon,
                }) => (
                  <Tooltip
                    key={label}
                    title={label}
                    arrow
                  >
                    <IconButton
                      component="a"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      sx={socialButtonSx}
                    >
                      <Icon
                        aria-hidden="true"
                        fontSize="small"
                      />
                    </IconButton>
                  </Tooltip>
                ),
              )}
            </Box>

            {/* Mobile menu trigger */}

            <IconButton
              type="button"
              aria-label="Open navigation menu"
              aria-controls={
                drawerOpen
                  ? "mobile-navigation-drawer"
                  : undefined
              }
              aria-expanded={drawerOpen}
              aria-haspopup="dialog"
              onClick={openDrawer}
              sx={{
                display: {
                  xs: "inline-flex",
                  lg: "none",
                },

                order: {
                  xs: 1,
                  lg: 3,
                },

                width: 44,
                height: 44,

                ml: {
                  xs: 0,
                  lg: "auto",
                },
                flexShrink: 0,

                color: COLORS.white,

                border:
                  "1px solid rgba(255, 255, 255, 0.12)",

                borderRadius: 2.25,

                backgroundColor:
                  "rgba(255, 255, 255, 0.04)",

                transition:
                  "color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease",

                ...focusVisibleSx,

                "&:hover": {
                  color: COLORS.accent,

                  borderColor:
                    "rgba(56, 189, 248, 0.3)",

                  backgroundColor:
                    "rgba(56, 189, 248, 0.1)",

                  transform: "scale(1.03)",
                },
              }}
            >
              <MenuRoundedIcon
                aria-hidden="true"
              />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/*
       * This spacer prevents the fixed navbar from covering the
       * beginning of the page without requiring external CSS.
       */}
      <Toolbar
        aria-hidden="true"
        sx={toolbarHeightSx}
      />

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={closeDrawer}
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          id: "mobile-navigation-drawer",
          role: "dialog",
          "aria-label": "Mobile navigation menu",

          sx: {
            width: "min(88vw, 360px)",
            maxWidth: "100%",
            overflow: "hidden",

            color: COLORS.white,

            backgroundColor:
              `${COLORS.drawer} !important`,

            backgroundImage:
              "none !important",

            borderRight:
              "1px solid rgba(56, 189, 248, 0.16)",

            boxShadow:
              "24px 0 70px rgba(0, 0, 0, 0.75)",

            ...reducedMotionSx,
          },
        }}
        BackdropProps={{
          sx: {
            backgroundColor:
              "rgba(0, 0, 0, 0.78)",

            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          },
        }}
      >
        <Box
          sx={{
            position: "relative",

            display: "flex",
            flexDirection: "column",

            height: "100%",
            minHeight: "100dvh",

            backgroundColor: COLORS.drawer,
            overflow: "hidden",

            "&::before": {
              content: '""',
              position: "absolute",

              top: -130,
              left: -140,

              width: 300,
              height: 300,

              borderRadius: "50%",

              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.13), transparent 68%)",

              pointerEvents: "none",
            },
          }}
        >
          {/* Mobile drawer header */}

          <Box
            sx={{
              position: "relative",
              zIndex: 1,

              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",

              minHeight: 82,
              px: 2,

              borderBottom:
                "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <Branding
              onNavigate={handleNavigation}
              compact
            />

            <IconButton
              type="button"
              aria-label="Close navigation menu"
              onClick={closeDrawer}
              sx={{
                width: 42,
                height: 42,

                ml: 1,
                flexShrink: 0,

                color: COLORS.white,

                border:
                  "1px solid rgba(255, 255, 255, 0.1)",

                borderRadius: 2,

                backgroundColor:
                  "rgba(255, 255, 255, 0.04)",

                transition:
                  "color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease",

                ...focusVisibleSx,

                "&:hover": {
                  color: COLORS.accent,

                  borderColor:
                    "rgba(56, 189, 248, 0.3)",

                  backgroundColor:
                    "rgba(56, 189, 248, 0.1)",

                  transform: "rotate(4deg)",
                },
              }}
            >
              <CloseRoundedIcon
                aria-hidden="true"
              />
            </IconButton>
          </Box>

          {/* Mobile navigation links */}

          <Box
            component="nav"
            aria-label="Mobile portfolio navigation"
            sx={{
              position: "relative",
              zIndex: 1,

              display: "flex",
              flexDirection: "column",

              flex: 1,
              minHeight: 0,

              px: 1.5,
              py: 2,

              overflowY: "auto",
              overscrollBehavior: "contain",

              scrollbarWidth: "thin",

              scrollbarColor:
                "rgba(56,189,248,.35) transparent",

              "&::-webkit-scrollbar": {
                width: 5,
              },

              "&::-webkit-scrollbar-thumb": {
                borderRadius: 999,

                backgroundColor:
                  "rgba(56,189,248,.35)",
              },
            }}
          >
            <List disablePadding>
              {NAV_ITEMS.map(
                (item, index) => {
                  const isActive =
                    activeId === item.id;

                  const { Icon } = item;

                  return (
                    <ListItemButton
                      key={item.id}
                      component={RouterLink}
                      to={item.path}
                      selected={isActive}
                      onClick={(event) =>
                        handleNavigation(
                          event,
                          item,
                        )
                      }
                      aria-current={
                        isActive
                          ? "page"
                          : undefined
                      }
                      sx={{
                        position: "relative",

                        minHeight: 56,

                        mb: 0.75,
                        px: 1.35,
                        pr: 1,

                        overflow: "hidden",

                        color: isActive
                          ? COLORS.accent
                          : "#e5e7eb",

                        border: isActive
                          ? "1px solid rgba(56, 189, 248, 0.3)"
                          : "1px solid rgba(255, 255, 255, 0.055)",

                        borderRadius: 2.5,

                        backgroundColor:
                          isActive
                            ? "rgba(56, 189, 248, 0.11)"
                            : "rgba(255, 255, 255, 0.025)",

                        transition:
                          "color 180ms ease, background-color 180ms ease, border-color 180ms ease, transform 180ms ease",

                        ...focusVisibleSx,

                        "&::before": {
                          content: '""',
                          position: "absolute",

                          top: "50%",
                          left: 0,

                          width: 3,

                          height: isActive
                            ? 28
                            : 0,

                          borderRadius:
                            "0 999px 999px 0",

                          backgroundColor:
                            COLORS.accent,

                          boxShadow:
                            "0 0 12px rgba(56, 189, 248, 0.85)",

                          transform:
                            "translateY(-50%)",

                          transition:
                            "height 180ms ease",
                        },

                        "&:hover": {
                          color:
                            COLORS.accent,

                          borderColor:
                            "rgba(56, 189, 248, 0.2)",

                          backgroundColor:
                            "rgba(56, 189, 248, 0.075)",

                          transform:
                            "translateX(4px)",
                        },

                        "&.Mui-selected": {
                          color:
                            COLORS.accent,

                          backgroundColor:
                            "rgba(56, 189, 248, 0.11)",
                        },

                        "&.Mui-selected:hover": {
                          backgroundColor:
                            "rgba(56, 189, 248, 0.14)",
                        },
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 42,
                          color: "inherit",
                        }}
                      >
                        <Box
                          sx={{
                            display: "grid",
                            placeItems: "center",

                            width: 34,
                            height: 34,

                            borderRadius: 1.75,

                            backgroundColor:
                              isActive
                                ? "rgba(56, 189, 248, 0.12)"
                                : "rgba(255, 255, 255, 0.04)",
                          }}
                        >
                          <Icon
                            aria-hidden="true"
                            sx={{
                              fontSize: 20,
                            }}
                          />
                        </Box>
                      </ListItemIcon>

                      <ListItemText
                        primary={item.label}
                        secondary={String(
                          index + 1,
                        ).padStart(2, "0")}
                        primaryTypographyProps={{
                          fontSize:
                            "1.05rem",

                          fontWeight:
                            isActive
                              ? 800
                              : 700,

                          color: "inherit",

                          letterSpacing:
                            "0.01em",
                        }}
                        secondaryTypographyProps={{
                          mt: 0.2,

                          color:
                            "rgba(148, 163, 184, 0.65)",

                          fontSize:
                            "0.64rem",

                          fontWeight: 700,

                          letterSpacing:
                            "0.1em",
                        }}
                      />

                      <ArrowOutwardRoundedIcon
                        aria-hidden="true"
                        sx={{
                          ml: 1,

                          fontSize: 18,

                          color: isActive
                            ? COLORS.accent
                            : "rgba(148, 163, 184, 0.55)",

                          opacity: isActive
                            ? 1
                            : 0.65,

                          transform: isActive
                            ? "translate(1px, -1px)"
                            : "none",

                          transition:
                            "transform 180ms ease, opacity 180ms ease",
                        }}
                      />
                    </ListItemButton>
                  );
                },
              )}
            </List>

            {/* Availability and social section */}

            <Box
              sx={{
                mt: "auto",
                pt: 3,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    "space-between",

                  gap: 1.5,
                  p: 1.25,

                  border:
                    "1px solid rgba(255, 255, 255, 0.07)",

                  borderRadius: 2.5,

                  backgroundColor:
                    "rgba(255, 255, 255, 0.025)",
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                    }}
                  >
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 7,
                        height: 7,

                        flexShrink: 0,

                        borderRadius: "50%",

                        backgroundColor:
                          "#22c55e",

                        boxShadow:
                          "0 0 10px rgba(34, 197, 94, 0.8)",
                      }}
                    />

                    <Typography
                      sx={{
                        color:
                          COLORS.white,

                        fontSize:
                          "0.76rem",

                        fontWeight: 700,
                      }}
                    >
                      Available for work
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      mt: 0.35,

                      color:
                        "rgba(148, 163, 184, 0.72)",

                      fontSize:
                        "0.67rem",
                    }}
                  >
                    Let&apos;s build something
                    great.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexShrink: 0,
                    gap: 0.6,
                  }}
                >
                  {SOCIAL_LINKS.map(
                    ({
                      label,
                      href,
                      Icon,
                    }) => (
                      <Tooltip
                        key={label}
                        title={label}
                        arrow
                      >
                        <IconButton
                          component="a"
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          sx={{
                            ...socialButtonSx,

                            width: 38,
                            height: 38,
                          }}
                        >
                          <Icon
                            aria-hidden="true"
                            sx={{
                              fontSize: 19,
                            }}
                          />
                        </IconButton>
                      </Tooltip>
                    ),
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;