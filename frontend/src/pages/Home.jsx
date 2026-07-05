import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { keyframes } from "@mui/system";

import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";

import { Link as RouterLink } from "react-router-dom";

const COLORS = {
  background: "#080b12",
  accent: "#38bdf8",
  accentBright: "#00e5ff",
  accentSoft: "#60a5fa",
  white: "#ffffff",
  text: "#b0b7c3",
  buttonText: "#061018",
};

const NAVBAR_HEIGHT = {
  xs: 82,
  sm: 88,
  md: 94,
};

const FOCUS_RING = "0 0 0 4px rgba(56, 189, 248, 0.28)";

/* Entry animations */

const slideFromLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-45px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideFromRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(45px) scale(0.94);
  }

  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
`;

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(28px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

/* Continuous decorative animations */

const floatImage = keyframes`
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-12px);
  }
`;

const pulseDot = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.55);
  }

  70% {
    transform: scale(1.08);
    opacity: 0.85;
    box-shadow: 0 0 0 9px rgba(56, 189, 248, 0);
  }

  100% {
    transform: scale(1);
    opacity: 1;
    box-shadow: 0 0 0 0 rgba(56, 189, 248, 0);
  }
`;

const rotateGlow = keyframes`
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
`;

const glowPulse = keyframes`
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.94);
  }

  50% {
    opacity: 0.85;
    transform: scale(1.06);
  }
`;

const gradientMove = keyframes`
  0%,
  100% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }
`;

const buttonShine = keyframes`
  from {
    transform: translateX(-140%) skewX(-20deg);
  }

  to {
    transform: translateX(260%) skewX(-20deg);
  }
`;

/**
 * Creates an entrance-animation style that remains fully visible
 * when the user has enabled reduced-motion preferences.
 */
const getRevealSx = (animation) => ({
  opacity: 0,
  animation,

  "@media (prefers-reduced-motion: reduce)": {
    opacity: 1,
    animation: "none",
    transform: "none",
  },
});

const focusVisibleSx = {
  outline: "none",

  "&.Mui-focusVisible": {
    boxShadow: FOCUS_RING,
  },
};

const Home = () => {
  return (
    <Box
      component="section"
      id="home"
      aria-labelledby="home-heading"
      sx={{
        position: "relative",

        display: "flex",
        alignItems: "center",

        width: "100%",

        /*
         * The navbar already renders a spacer, so subtracting its height
         * keeps the complete hero within the remaining viewport.
         */
        minHeight: {
          xs: `calc(100vh - ${NAVBAR_HEIGHT.xs}px)`,
          sm: `calc(100vh - ${NAVBAR_HEIGHT.sm}px)`,
          md: `calc(100vh - ${NAVBAR_HEIGHT.md}px)`,
        },

        scrollMarginTop: {
          xs: `${NAVBAR_HEIGHT.xs}px`,
          sm: `${NAVBAR_HEIGHT.sm}px`,
          md: `${NAVBAR_HEIGHT.md}px`,
        },

        overflow: "hidden",

        bgcolor: COLORS.background,
        color: COLORS.white,

        py: {
          xs: 6,
          sm: 7,
          md: 5,
          lg: 6,
        },

        "@supports (height: 100svh)": {
          minHeight: {
            xs: `calc(100svh - ${NAVBAR_HEIGHT.xs}px)`,
            sm: `calc(100svh - ${NAVBAR_HEIGHT.sm}px)`,
            md: `calc(100svh - ${NAVBAR_HEIGHT.md}px)`,
          },
        },

        /* Decorative top-right background glow */
        "&::before": {
          content: '""',
          position: "absolute",

          width: {
            xs: 300,
            sm: 460,
            md: 650,
          },

          height: {
            xs: 300,
            sm: 460,
            md: 650,
          },

          top: {
            xs: -130,
            md: -270,
          },

          right: {
            xs: -170,
            md: -210,
          },

          borderRadius: "50%",

          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(8, 11, 18, 0) 70%)",

          filter: {
            xs: "blur(12px)",
            md: "blur(18px)",
          },

          animation: `${glowPulse} 6s ease-in-out infinite`,

          pointerEvents: "none",
        },

        /* Decorative bottom-left background glow */
        "&::after": {
          content: '""',
          position: "absolute",

          width: {
            xs: 260,
            md: 450,
          },

          height: {
            xs: 260,
            md: 450,
          },

          left: {
            xs: -170,
            md: -230,
          },

          bottom: {
            xs: -130,
            md: -210,
          },

          borderRadius: "50%",

          background:
            "radial-gradient(circle, rgba(0, 229, 255, 0.13) 0%, rgba(8, 11, 18, 0) 72%)",

          filter: {
            xs: "blur(14px)",
            md: "blur(20px)",
          },

          animation: `${glowPulse} 7s ease-in-out infinite reverse`,

          pointerEvents: "none",
        },

        /*
         * Disable decorative movement without hiding content that
         * normally becomes visible through entrance animations.
         */
        "@media (prefers-reduced-motion: reduce)": {
          "&::before, &::after": {
            animation: "none",
          },

          "&, & *": {
            scrollBehavior: "auto !important",
            transitionDuration: "0.01ms !important",
          },
        },
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,

          px: {
            xs: 2,
            sm: 3,
            lg: 4,
          },
        }}
      >
        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 1.08fr) minmax(340px, 0.92fr)",
            },

            alignItems: "center",

            gap: {
              xs: 6,
              sm: 8,
              md: 6,
              lg: 9,
              xl: 11,
            },
          }}
        >
          {/* Hero introduction and calls to action */}

          <Box
            sx={{
              minWidth: 0,

              textAlign: {
                xs: "center",
                md: "left",
              },
            }}
          >
            {/* Developer status badge */}

            <Box
              sx={getRevealSx(
                `${fadeUp} 650ms 100ms ease-out forwards`,
              )}
            >
              <Typography
                component="p"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.2,

                  m: 0,
                  mb: 2,

                  px: 2,
                  py: 0.85,

                  border:
                    "1px solid rgba(56, 189, 248, 0.28)",

                  borderRadius: 999,

                  bgcolor:
                    "rgba(56, 189, 248, 0.07)",

                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",

                  color: COLORS.accent,

                  fontSize: {
                    xs: "0.76rem",
                    sm: "0.84rem",
                  },

                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",

                  boxShadow:
                    "inset 0 0 18px rgba(56, 189, 248, 0.04)",
                }}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 8,
                    height: 8,

                    flexShrink: 0,

                    borderRadius: "50%",

                    bgcolor: COLORS.accent,

                    animation: `${pulseDot} 2s ease-out infinite`,

                    "@media (prefers-reduced-motion: reduce)": {
                      animation: "none",
                    },
                  }}
                />

                Full Stack Developer
              </Typography>
            </Box>

            {/* Primary page heading */}

            <Typography
              component="h1"
              id="home-heading"
              sx={{
                m: 0,

                maxWidth: {
                  xs: "100%",
                  md: 800,
                },

                mx: {
                  xs: "auto",
                  md: 0,
                },

                fontFamily:
                  '"Inter", "Poppins", "Segoe UI", Arial, sans-serif',

                fontSize:
                  "clamp(2.65rem, 5.15vw, 5.15rem)",

                fontWeight: 800,

                lineHeight: {
                  xs: 1.1,
                  md: 1.04,
                },

                letterSpacing: {
                  xs: "-0.04em",
                  md: "-0.055em",
                },

                textWrap: "balance",
              }}
            >
              <Box
                component="span"
                sx={{
                  display: "block",

                  color: COLORS.white,

                  textShadow:
                    "0 8px 30px rgba(0, 0, 0, 0.3)",

                  ...getRevealSx(
                    `${slideFromLeft} 750ms 220ms ease-out forwards`,
                  ),
                }}
              >
                Hi, I&apos;m Hassan
              </Box>

              <Box
                component="span"
                sx={{
                  display: "block",

                  mt: {
                    xs: 1,
                    sm: 1.2,
                  },

                  fontSize:
                    "clamp(2.15rem, 4.65vw, 4.75rem)",

                  ...getRevealSx(
                    `${slideFromLeft} 750ms 380ms ease-out forwards`,
                  ),
                }}
              >
                <Box
                  component="span"
                  sx={{
                    color: COLORS.white,
                  }}
                >
                  Full Stack{" "}
                </Box>

                <Box
                  component="span"
                  sx={{
                    display: {
                      xs: "block",
                      sm: "inline",
                    },

                    background:
                      "linear-gradient(90deg, #38bdf8, #00e5ff, #60a5fa, #38bdf8)",

                    backgroundSize: "250% 250%",

                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",

                    animation: `${gradientMove} 5s ease infinite`,

                    filter:
                      "drop-shadow(0 6px 18px rgba(56, 189, 248, 0.18))",

                    "@media (prefers-reduced-motion: reduce)": {
                      animation: "none",
                    },
                  }}
                >
                  Web Developer
                </Box>
              </Box>
            </Typography>

            {/* Professional summary */}

            <Typography
              component="p"
              sx={{
                maxWidth: 650,

                mt: {
                  xs: 3,
                  sm: 3.5,
                },

                mb: 0,

                mx: {
                  xs: "auto",
                  md: 0,
                },

                color: COLORS.text,

                fontSize: {
                  xs: "1rem",
                  sm: "1.08rem",
                  md: "1.17rem",
                },

                fontWeight: 400,
                lineHeight: 1.8,

                textWrap: "pretty",

                ...getRevealSx(
                  `${fadeUp} 750ms 550ms ease-out forwards`,
                ),
              }}
            >
              I build modern, fast, and scalable web applications using React,
              Django, and other modern web technologies.
            </Typography>

            {/* Primary calls to action */}

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
              sx={{
                mt: {
                  xs: 4,
                  sm: 4.5,
                },

                justifyContent: {
                  xs: "center",
                  md: "flex-start",
                },

                alignItems: {
                  xs: "stretch",
                  sm: "center",
                },

                width: {
                  xs: "100%",
                  sm: "auto",
                },

                ...getRevealSx(
                  `${fadeUp} 750ms 720ms ease-out forwards`,
                ),
              }}
            >
              <Button
                component={RouterLink}
                to="/projects"
                variant="contained"
                size="large"
                endIcon={
                  <ArrowOutwardRoundedIcon aria-hidden="true" />
                }
                sx={{
                  position: "relative",

                  minWidth: 180,
                  minHeight: 54,

                  px: 3.6,

                  overflow: "hidden",

                  borderRadius: "13px",

                  bgcolor: COLORS.accent,
                  color: COLORS.buttonText,

                  fontSize: "0.96rem",
                  fontWeight: 700,
                  textTransform: "none",

                  boxShadow:
                    "0 12px 30px rgba(56, 189, 248, 0.25)",

                  transition:
                    "transform 280ms ease, box-shadow 280ms ease, background-color 280ms ease",

                  ...focusVisibleSx,

                  "&::before": {
                    content: '""',
                    position: "absolute",

                    top: 0,
                    left: 0,

                    width: "35%",
                    height: "100%",

                    background:
                      "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent)",

                    transform:
                      "translateX(-140%) skewX(-20deg)",

                    pointerEvents: "none",
                  },

                  "&:hover": {
                    bgcolor: COLORS.accentBright,

                    transform: "translateY(-4px)",

                    boxShadow:
                      "0 17px 40px rgba(0, 229, 255, 0.33)",
                  },

                  "&:hover::before": {
                    animation: `${buttonShine} 750ms ease`,
                  },

                  "&:active": {
                    transform:
                      "translateY(-1px) scale(0.98)",
                  },

                  "@media (prefers-reduced-motion: reduce)": {
                    "&:hover": {
                      transform: "none",
                    },

                    "&:hover::before": {
                      animation: "none",
                    },

                    "&:active": {
                      transform: "none",
                    },
                  },
                }}
              >
                View Projects
              </Button>

              <Button
                component={RouterLink}
                to="/contact"
                variant="outlined"
                size="large"
                startIcon={
                  <MailOutlineRoundedIcon aria-hidden="true" />
                }
                sx={{
                  minWidth: 180,
                  minHeight: 54,

                  px: 3.6,

                  borderWidth: "1.5px",
                  borderColor:
                    "rgba(56, 189, 248, 0.85)",

                  borderRadius: "13px",

                  color: COLORS.white,

                  bgcolor:
                    "rgba(56, 189, 248, 0.025)",

                  fontSize: "0.96rem",
                  fontWeight: 700,
                  textTransform: "none",

                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",

                  transition:
                    "transform 280ms ease, box-shadow 280ms ease, background-color 280ms ease, border-color 280ms ease",

                  ...focusVisibleSx,

                  "&:hover": {
                    borderWidth: "1.5px",
                    borderColor: COLORS.accentBright,

                    bgcolor:
                      "rgba(56, 189, 248, 0.1)",

                    transform: "translateY(-4px)",

                    boxShadow:
                      "0 14px 34px rgba(56, 189, 248, 0.13)",
                  },

                  "&:active": {
                    transform:
                      "translateY(-1px) scale(0.98)",
                  },

                  "@media (prefers-reduced-motion: reduce)": {
                    "&:hover, &:active": {
                      transform: "none",
                    },
                  },
                }}
              >
                Contact Me
              </Button>
            </Stack>
          </Box>

          {/* Hero profile image */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",

              justifyContent: {
                xs: "center",
                md: "flex-end",
              },

              width: "100%",
              minWidth: 0,

              ...getRevealSx(
                `${slideFromRight} 950ms 300ms ease-out forwards`,
              ),
            }}
          >
            <Box
              sx={{
                position: "relative",

                width: "fit-content",
                maxWidth: "100%",

                animation:
                  `${floatImage} 5s ease-in-out infinite`,

                "@media (prefers-reduced-motion: reduce)": {
                  animation: "none",
                },
              }}
            >
              {/* Rotating decorative border glow */}

              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",

                  inset: {
                    xs: -8,
                    sm: -13,
                    md: -15,
                  },

                  overflow: "hidden",

                  borderRadius: {
                    xs: "30px",
                    md: "44px",
                  },

                  opacity: {
                    xs: 0.48,
                    sm: 0.62,
                  },

                  pointerEvents: "none",

                  "&::before": {
                    content: '""',
                    position: "absolute",

                    width: "145%",
                    height: "145%",

                    top: "-22.5%",
                    left: "-22.5%",

                    background:
                      "conic-gradient(from 0deg, transparent 0deg, transparent 60deg, rgba(56, 189, 248, 0.8) 115deg, transparent 165deg, transparent 250deg, rgba(0, 229, 255, 0.65) 310deg, transparent 360deg)",

                    animation:
                      `${rotateGlow} 8s linear infinite`,
                  },

                  "@media (prefers-reduced-motion: reduce)": {
                    "&::before": {
                      animation: "none",
                    },
                  },
                }}
              />

              {/* Framed profile image container */}

              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,

                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",

                  width: "fit-content",
                  height: "fit-content",
                  maxWidth: "100%",

                  p: {
                    xs: 1,
                    sm: 1.25,
                    md: 1.5,
                  },

                  overflow: "hidden",

                  border:
                    "1px solid rgba(125, 211, 252, 0.32)",

                  borderRadius: {
                    xs: "28px",
                    md: "38px",
                  },

                  background:
                    "linear-gradient(145deg, rgba(56, 189, 248, 0.17) 0%, rgba(15, 23, 42, 0.72) 45%, rgba(0, 229, 255, 0.09) 100%)",

                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",

                  boxShadow: {
                    xs:
                      "0 22px 55px rgba(0, 0, 0, 0.45), 0 0 32px rgba(56, 189, 248, 0.12)",
                    md:
                      "0 28px 75px rgba(0, 0, 0, 0.48), 0 0 48px rgba(56, 189, 248, 0.16), inset 0 0 35px rgba(56, 189, 248, 0.035)",
                  },

                  transition:
                    "transform 400ms ease, box-shadow 400ms ease",

                  "&:hover": {
                    transform: {
                      xs: "none",
                      md: "translateY(-4px) scale(1.015)",
                    },

                    boxShadow: {
                      xs:
                        "0 22px 55px rgba(0, 0, 0, 0.45), 0 0 32px rgba(56, 189, 248, 0.12)",
                      md:
                        "0 35px 90px rgba(0, 0, 0, 0.52), 0 0 65px rgba(56, 189, 248, 0.24), inset 0 0 40px rgba(56, 189, 248, 0.055)",
                    },
                  },

                  "&:hover img": {
                    transform: {
                      xs: "none",
                      md: "scale(1.035)",
                    },

                    filter:
                      "drop-shadow(0 26px 34px rgba(0, 0, 0, 0.5))",
                  },

                  /* Decorative light behind the profile */
                  "&::before": {
                    content: '""',
                    position: "absolute",

                    width: "76%",
                    aspectRatio: "1 / 1",

                    top: "10%",
                    left: "12%",

                    borderRadius: "50%",

                    background:
                      "radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, rgba(0, 229, 255, 0.09) 45%, transparent 72%)",

                    filter: "blur(3px)",

                    animation:
                      `${glowPulse} 4.5s ease-in-out infinite`,

                    pointerEvents: "none",
                  },

                  /* Decorative shadow below the profile */
                  "&::after": {
                    content: '""',
                    position: "absolute",

                    width: "66%",
                    height: 34,

                    bottom: 8,
                    left: "17%",

                    borderRadius: "50%",

                    bgcolor: "rgba(0, 0, 0, 0.4)",
                    filter: "blur(15px)",

                    pointerEvents: "none",
                  },

                  "@media (prefers-reduced-motion: reduce)": {
                    "&, &:hover": {
                      transform: "none",
                    },

                    "&::before": {
                      animation: "none",
                    },

                    "&:hover img": {
                      transform: "none",
                    },
                  },
                }}
              >
                <Box
                  component="img"
                  src="/hero-pic.png"
                  alt="Hassan, Full Stack Web Developer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  sx={{
                    position: "relative",
                    zIndex: 2,

                    display: "block",

                    width: {
                      xs: 275,
                      sm: 350,
                      md: 405,
                      lg: 455,
                    },

                    maxWidth: "100%",
                    height: "auto",

                    objectFit: "contain",
                    objectPosition: "center",

                    borderRadius: {
                      xs: "22px",
                      md: "30px",
                    },

                    filter:
                      "drop-shadow(0 20px 28px rgba(0, 0, 0, 0.42))",

                    userSelect: "none",

                    transition:
                      "transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1), filter 500ms ease",

                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                    },
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;