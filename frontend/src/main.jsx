import {
  Component,
  StrictMode,
} from "react";

import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import {
  Box,
  Button,
  Paper,
  Typography,
} from "@mui/material";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";

import App from "./App";
import "./index.css";

const COLORS = {
  background: "#020511",
  surface: "#091022",
  white: "#ffffff",
  text: "#d8dee9",
  muted: "#94a3b8",
  accent: "#38bdf8",
  accentBright: "#00e5ff",
  purple: "#8b5cf6",
  error: "#fb7185",
};

const FOCUS_RING =
  "0 0 0 4px rgba(56, 189, 248, 0.28)";

/*
 * Vite exposes the configured deployment base through BASE_URL.
 * Removing its trailing slash produces a valid React Router basename.
 */
const APP_BASE_URL =
  import.meta.env.BASE_URL || "/";

const ROUTER_BASENAME =
  APP_BASE_URL === "/"
    ? "/"
    : APP_BASE_URL.replace(/\/+$/, "");

const focusVisibleSx = {
  outline: "none",

  "&.Mui-focusVisible": {
    boxShadow: FOCUS_RING,
  },
};

/**
 * Prevents an unexpected rendering error from leaving the portfolio
 * completely blank and gives the visitor clear recovery options.
 */
class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    /*
     * Genuine runtime errors remain visible to developers without
     * producing console output during normal successful rendering.
     */
    console.error(
      "The portfolio application encountered an unrecoverable rendering error.",
      error,
      errorInfo,
    );
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReturnHome = () => {
    window.location.assign(APP_BASE_URL);
  };

  render() {
    const { hasError, error } =
      this.state;

    const { children } = this.props;

    if (!hasError) {
      return children;
    }

    return (
      <Box
        component="main"
        sx={{
          position: "relative",

          display: "grid",
          placeItems: "center",

          width: "100%",
          minHeight: "100vh",

          px: {
            xs: 2,
            sm: 3,
          },

          py: {
            xs: 5,
            sm: 7,
          },

          overflow: "hidden",

          color: COLORS.white,

          background: `
            radial-gradient(
              circle at 20% 20%,
              rgba(56, 189, 248, 0.12),
              transparent 35%
            ),
            radial-gradient(
              circle at 85% 80%,
              rgba(139, 92, 246, 0.14),
              transparent 38%
            ),
            linear-gradient(
              145deg,
              #020511,
              #080b16
            )
          `,

          "@supports (min-height: 100dvh)": {
            minHeight: "100dvh",
          },

          "&::before": {
            content: '""',
            position: "absolute",

            top: -170,
            right: -150,

            width: 360,
            height: 360,

            borderRadius: "50%",

            background:
              "radial-gradient(circle, rgba(251, 113, 133, 0.13), transparent 70%)",

            filter: "blur(22px)",
            pointerEvents: "none",
          },

          "&::after": {
            content: '""',
            position: "absolute",

            bottom: -190,
            left: -170,

            width: 390,
            height: 390,

            borderRadius: "50%",

            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.12), transparent 70%)",

            filter: "blur(24px)",
            pointerEvents: "none",
          },

          "@media (prefers-reduced-motion: reduce)": {
            "&, & *": {
              transition:
                "none !important",

              animation:
                "none !important",
            },
          },
        }}
      >
        <Paper
          role="alert"
          aria-live="assertive"
          aria-labelledby="application-error-title"
          aria-describedby="application-error-description"
          elevation={0}
          sx={{
            position: "relative",
            zIndex: 1,

            width: "100%",
            maxWidth: 620,

            px: {
              xs: 2.4,
              sm: 4,
              md: 4.5,
            },

            py: {
              xs: 3.2,
              sm: 4.2,
            },

            overflow: "hidden",

            color: COLORS.white,

            border:
              "1px solid rgba(251, 113, 133, 0.28)",

            borderRadius: {
              xs: "20px",
              sm: "26px",
            },

            background: `
              radial-gradient(
                circle at 100% 0%,
                rgba(251, 113, 133, 0.1),
                transparent 38%
              ),
              linear-gradient(
                145deg,
                rgba(10, 16, 34, 0.98),
                rgba(4, 8, 20, 0.99)
              )
            `,

            boxShadow: `
              inset 0 1px 0 rgba(255, 255, 255, 0.04),
              0 30px 80px rgba(0, 0, 0, 0.48),
              0 0 38px rgba(251, 113, 133, 0.07)
            `,

            textAlign: "center",

            "&::before": {
              content: '""',
              position: "absolute",

              top: 0,
              right: 0,
              left: 0,

              height: 2,

              background:
                "linear-gradient(90deg, transparent, #fb7185, #8b5cf6, #38bdf8, transparent)",

              pointerEvents: "none",
            },
          }}
        >
          {/* Visual error indicator */}

          <Box
            aria-hidden="true"
            sx={{
              display: "grid",
              placeItems: "center",

              width: {
                xs: 68,
                sm: 76,
              },

              height: {
                xs: 68,
                sm: 76,
              },

              mx: "auto",
              mb: 2.2,

              color: COLORS.error,

              border:
                "1px solid rgba(251, 113, 133, 0.35)",

              borderRadius: {
                xs: "18px",
                sm: "21px",
              },

              background:
                "linear-gradient(145deg, rgba(251, 113, 133, 0.15), rgba(139, 92, 246, 0.06))",

              boxShadow:
                "inset 0 0 25px rgba(251, 113, 133, 0.08), 0 0 26px rgba(251, 113, 133, 0.1)",

              "& svg": {
                fontSize: {
                  xs: 36,
                  sm: 41,
                },
              },
            }}
          >
            <ReportProblemOutlinedIcon />
          </Box>

          <Typography
            component="p"
            sx={{
              display: "inline-flex",
              alignItems: "center",

              gap: 0.8,

              m: 0,
              mb: 1.3,

              px: 1.5,
              py: 0.65,

              color: COLORS.error,

              border:
                "1px solid rgba(251, 113, 133, 0.24)",

              borderRadius: 999,

              backgroundColor:
                "rgba(251, 113, 133, 0.065)",

              fontSize: {
                xs: "0.7rem",
                sm: "0.76rem",
              },

              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
            }}
          >
            Application Error
          </Typography>

          <Typography
            component="h1"
            id="application-error-title"
            sx={{
              m: 0,

              color: COLORS.white,

              fontSize: {
                xs: "2rem",
                sm: "2.45rem",
              },

              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.04em",

              textWrap: "balance",
            }}
          >
            Something went wrong
          </Typography>

          <Typography
            component="p"
            id="application-error-description"
            sx={{
              maxWidth: 480,

              mt: 1.5,
              mb: 0,
              mx: "auto",

              color: COLORS.muted,

              fontSize: {
                xs: "0.9rem",
                sm: "1rem",
              },

              fontWeight: 400,
              lineHeight: 1.7,

              textWrap: "pretty",
            }}
          >
            The portfolio could not finish loading because an unexpected
            application error occurred. Refresh the page or return to the
            homepage and try again.
          </Typography>

          {/* Recovery actions */}

          <Box
            sx={{
              display: "flex",

              flexDirection: {
                xs: "column",
                sm: "row",
              },

              justifyContent: "center",

              gap: 1.5,

              mt: {
                xs: 3,
                sm: 3.5,
              },
            }}
          >
            <Button
              type="button"
              variant="contained"
              startIcon={
                <RefreshRoundedIcon aria-hidden="true" />
              }
              onClick={this.handleReload}
              sx={{
                minWidth: {
                  sm: 170,
                },

                minHeight: 50,

                px: 3,

                color: "#061018",

                borderRadius: "12px",

                background:
                  "linear-gradient(90deg, #38bdf8, #00e5ff)",

                boxShadow:
                  "0 12px 30px rgba(56, 189, 248, 0.24)",

                fontSize: "0.92rem",
                fontWeight: 700,
                textTransform: "none",

                transition:
                  "transform 220ms ease, box-shadow 220ms ease, filter 220ms ease",

                ...focusVisibleSx,

                "&:hover": {
                  transform:
                    "translateY(-3px)",

                  filter:
                    "brightness(1.06)",

                  boxShadow:
                    "0 16px 38px rgba(56, 189, 248, 0.34)",
                },

                "&:active": {
                  transform:
                    "translateY(0)",
                },

                "@media (hover: none)": {
                  "&:hover": {
                    transform: "none",
                  },
                },

                "@media (prefers-reduced-motion: reduce)": {
                  transition: "none",

                  "&:hover, &:active": {
                    transform: "none",
                  },
                },
              }}
            >
              Try Again
            </Button>

            <Button
              type="button"
              variant="outlined"
              startIcon={
                <HomeRoundedIcon aria-hidden="true" />
              }
              onClick={this.handleReturnHome}
              sx={{
                minWidth: {
                  sm: 170,
                },

                minHeight: 50,

                px: 3,

                color: COLORS.white,

                borderWidth: "1px",
                borderColor:
                  "rgba(56, 189, 248, 0.45)",

                borderRadius: "12px",

                backgroundColor:
                  "rgba(56, 189, 248, 0.035)",

                fontSize: "0.92rem",
                fontWeight: 700,
                textTransform: "none",

                transition:
                  "transform 220ms ease, border-color 220ms ease, background-color 220ms ease",

                ...focusVisibleSx,

                "&:hover": {
                  borderWidth: "1px",
                  borderColor:
                    COLORS.accentBright,

                  backgroundColor:
                    "rgba(56, 189, 248, 0.1)",

                  transform:
                    "translateY(-3px)",
                },

                "&:active": {
                  transform:
                    "translateY(0)",
                },

                "@media (hover: none)": {
                  "&:hover": {
                    transform: "none",
                  },
                },

                "@media (prefers-reduced-motion: reduce)": {
                  transition: "none",

                  "&:hover, &:active": {
                    transform: "none",
                  },
                },
              }}
            >
              Return Home
            </Button>
          </Box>

          {/*
           * Technical details help during development but remain hidden
           * from visitors in the production build.
           */}
          {import.meta.env.DEV && error && (
            <Box
              component="details"
              sx={{
                mt: 3,

                color: COLORS.text,

                border:
                  "1px solid rgba(148, 163, 184, 0.14)",

                borderRadius: "12px",

                backgroundColor:
                  "rgba(2, 6, 18, 0.7)",

                textAlign: "left",

                "& summary": {
                  p: 1.4,

                  color: COLORS.accent,

                  cursor: "pointer",

                  fontSize: "0.83rem",
                  fontWeight: 700,

                  outline: "none",
                },

                "& summary:focus-visible": {
                  boxShadow:
                    `inset ${FOCUS_RING}`,

                  borderRadius: "11px",
                },
              }}
            >
              <Box
                component="pre"
                sx={{
                  maxHeight: 220,

                  m: 0,
                  p: 1.5,

                  overflow: "auto",

                  color: "#cbd5e1",

                  borderTop:
                    "1px solid rgba(148, 163, 184, 0.12)",

                  fontFamily:
                    '"SFMono-Regular", Consolas, "Liberation Mono", monospace',

                  fontSize: "0.72rem",
                  lineHeight: 1.6,

                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                }}
              >
                {error.stack ||
                  error.message ||
                  String(error)}
              </Box>
            </Box>
          )}
        </Paper>
      </Box>
    );
  }
}

const rootElement =
  document.getElementById("root");

if (!(rootElement instanceof HTMLElement)) {
  throw new Error(
    'A valid root HTML element with the ID "root" was not found.',
  );
}

const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <AppErrorBoundary>
      <BrowserRouter
        basename={ROUTER_BASENAME}
      >
        <App />
      </BrowserRouter>
    </AppErrorBoundary>
  </StrictMode>,
);