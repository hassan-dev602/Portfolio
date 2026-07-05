import {
  Box,
  Container,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";

import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

const COLORS = {
  background: "#020511",
  surface: "#091022",
  white: "#ffffff",
  text: "#d8dee9",
  muted: "#94a3b8",
  accent: "#38bdf8",
  accentBright: "#00e5ff",
  purple: "#8b5cf6",
  purpleBright: "#a855f7",
};

const NAVBAR_HEIGHT = {
  xs: 82,
  sm: 88,
  md: 94,
};

const SKILLS_GAINED = [
  {
    title: "Frontend Development",
    value: 90,
    Icon: DesktopWindowsOutlinedIcon,
  },
  {
    title: "Backend Development",
    value: 90,
    Icon: DnsOutlinedIcon,
  },
  {
    title: "Database Management",
    value: 85,
    Icon: StorageOutlinedIcon,
  },
  {
    title: "API Development",
    value: 90,
    Icon: ApiRoundedIcon,
  },
  {
    title: "Problem Solving",
    value: 88,
    Icon: PsychologyOutlinedIcon,
  },
  {
    title: "Clean Code",
    value: 85,
    Icon: DataObjectRoundedIcon,
  },
];

const EXPERIENCE_POINTS = [
  "Building responsive and user-focused web interfaces",
  "Implementing secure authentication and authorization",
  "Developing RESTful APIs with Django REST Framework",
  "Managing MySQL databases and CRUD workflows",
  "Integrating React frontend with backend services",
  "Writing clean, reusable, and maintainable code",
];

const sharedCardSx = {
  position: "relative",

  width: "100%",
  minWidth: 0,
  height: "100%",

  overflow: "hidden",

  color: COLORS.white,

  border:
    "1px solid rgba(139, 92, 246, 0.38)",

  borderRadius: {
    xs: "19px",
    sm: "23px",
  },

  background: `
    radial-gradient(
      circle at 15% 5%,
      rgba(56, 189, 248, 0.07),
      transparent 36%
    ),
    linear-gradient(
      145deg,
      rgba(9, 16, 34, 0.98),
      rgba(4, 9, 22, 0.99)
    )
  `,

  boxShadow: `
    inset 0 1px 0 rgba(255, 255, 255, 0.035),
    inset 0 0 42px rgba(89, 46, 174, 0.035),
    0 18px 48px rgba(0, 0, 0, 0.24)
  `,

  transition:
    "transform 280ms ease, border-color 280ms ease, box-shadow 280ms ease",

  "&:hover": {
    transform: "translateY(-5px)",

    borderColor:
      "rgba(56, 189, 248, 0.45)",

    boxShadow: `
      inset 0 1px 0 rgba(255, 255, 255, 0.045),
      inset 0 0 42px rgba(89, 46, 174, 0.045),
      0 24px 58px rgba(0, 0, 0, 0.34),
      0 0 28px rgba(56, 189, 248, 0.08)
    `,
  },

  "@media (hover: none)": {
    "&:hover": {
      transform: "none",
    },
  },

  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",

    "&:hover": {
      transform: "none",
    },
  },
};

/**
 * Displays one skill with an icon, percentage label, and an
 * accessible determinate progress indicator.
 */
function SkillRow({ title, value, Icon }) {
  const safeValue = Math.min(
    100,
    Math.max(0, value),
  );

  return (
    <Box
      component="li"
      sx={{
        display: "grid",

        gridTemplateColumns: {
          xs: "34px minmax(0, 1fr)",
          sm: "42px minmax(0, 1fr)",
        },

        alignItems: "center",

        minWidth: 0,

        columnGap: {
          xs: 1.2,
          sm: 1.5,
        },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          display: "grid",
          placeItems: "center",

          width: {
            xs: 32,
            sm: 38,
          },

          height: {
            xs: 32,
            sm: 38,
          },

          color: COLORS.accent,

          border:
            "1px solid rgba(56, 189, 248, 0.22)",

          borderRadius: "10px",

          backgroundColor:
            "rgba(56, 189, 248, 0.065)",

          "& svg": {
            fontSize: {
              xs: 20,
              sm: 23,
            },
          },
        }}
      >
        <Icon />
      </Box>

      <Box
        sx={{
          width: "100%",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",

            width: "100%",
            minWidth: 0,

            gap: 1,
            mb: 0.8,
          }}
        >
          <Typography
            component="span"
            sx={{
              minWidth: 0,

              color: "#f4f2f7",

              fontSize: {
                xs: "0.82rem",
                sm: "0.91rem",
                md: "0.96rem",
                lg: "0.99rem",
              },

              fontWeight: 500,
              lineHeight: 1.25,

              overflowWrap: "break-word",
            }}
          >
            {title}
          </Typography>

          <Typography
            component="span"
            aria-hidden="true"
            sx={{
              flexShrink: 0,

              color: "#f4f2f7",

              fontSize: {
                xs: "0.77rem",
                sm: "0.86rem",
                md: "0.91rem",
              },

              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {safeValue}%
          </Typography>
        </Box>

        <Box
          sx={{
            position: "relative",

            width: "100%",
            minWidth: 0,
          }}
        >
          <LinearProgress
            variant="determinate"
            value={safeValue}
            aria-label={`${title} proficiency`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={safeValue}
            aria-valuetext={`${safeValue} percent`}
            sx={{
              width: "100%",

              height: {
                xs: 5,
                sm: 6,
              },

              overflow: "hidden",

              borderRadius: 999,

              backgroundColor:
                "rgba(118, 129, 159, 0.19)",

              "& .MuiLinearProgress-bar": {
                borderRadius: 999,

                background:
                  "linear-gradient(90deg, #38bdf8 0%, #6366f1 48%, #a855f7 100%)",

                boxShadow:
                  "0 0 8px rgba(99, 102, 241, 0.7), 0 0 14px rgba(168, 85, 247, 0.35)",

                transition:
                  "transform 600ms ease",
              },

              "@media (prefers-reduced-motion: reduce)": {
                "& .MuiLinearProgress-bar": {
                  transition: "none",
                },
              },
            }}
          />

          {/* Decorative marker at the current progress value */}

          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",

              top: "50%",
              left: `clamp(4px, ${safeValue}%, calc(100% - 4px))`,

              width: {
                xs: 7,
                sm: 8,
              },

              height: {
                xs: 7,
                sm: 8,
              },

              zIndex: 1,

              borderRadius: "50%",

              backgroundColor:
                COLORS.white,

              boxShadow: `
                0 0 4px #ffffff,
                0 0 10px #6366f1,
                0 0 17px #a855f7
              `,

              transform:
                "translate(-50%, -50%)",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

/**
 * Displays one responsibility as an accessible semantic list item.
 */
function ExperiencePoint({ children }) {
  return (
    <Box
      component="li"
      sx={{
        display: "flex",
        alignItems: "flex-start",

        width: "100%",
        minWidth: 0,

        gap: {
          xs: 1,
          sm: 1.2,
        },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          width: 9,
          height: 9,

          mt: "6px",
          flexShrink: 0,

          borderRadius: "50%",

          background:
            "linear-gradient(135deg, #38bdf8 0%, #8b5cf6 55%, #c46cff 100%)",

          boxShadow:
            "0 0 10px rgba(99, 102, 241, 0.65)",
        }}
      />

      <Typography
        component="span"
        sx={{
          minWidth: 0,

          color: COLORS.text,

          fontSize: {
            xs: "0.84rem",
            sm: "0.91rem",
            md: "0.95rem",
            lg: "0.98rem",
          },

          fontWeight: 400,
          lineHeight: 1.5,

          overflowWrap: "break-word",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}

/**
 * Portfolio experience overview containing a project-based role,
 * core responsibilities, and the technical skills gained.
 *
 * App.jsx already supplies the outer section and "experience" ID.
 */
function Experience() {
  return (
    <Box
      aria-labelledby="experience-heading"
      sx={{
        position: "relative",
        isolation: "isolate",

        display: "flex",
        alignItems: "center",

        width: "100%",
        minWidth: 0,

        overflow: "hidden",

        color: COLORS.white,

        minHeight: {
          xs: "auto",
          lg: `calc(100vh - ${NAVBAR_HEIGHT.md}px)`,
        },

        py: {
          xs: 6,
          sm: 7,
          md: 6.5,
          lg: 6,
        },

        background: `
          radial-gradient(
            circle at 17% 54%,
            rgba(56, 189, 248, 0.08),
            transparent 32%
          ),
          radial-gradient(
            circle at 84% 18%,
            rgba(139, 92, 246, 0.1),
            transparent 31%
          ),
          linear-gradient(
            135deg,
            #020611 0%,
            #050916 50%,
            #020611 100%
          )
        `,

        "@supports (height: 100svh)": {
          minHeight: {
            xs: "auto",
            lg: `calc(100svh - ${NAVBAR_HEIGHT.md}px)`,
          },
        },

        "&::before": {
          content: '""',
          position: "absolute",

          left: {
            xs: -220,
            md: -170,
          },

          bottom: -170,

          width: 390,
          height: 390,

          borderRadius: "50%",

          backgroundColor:
            "rgba(56, 189, 248, 0.07)",

          filter: {
            xs: "blur(80px)",
            md: "blur(105px)",
          },

          pointerEvents: "none",
        },

        "&::after": {
          content: '""',
          position: "absolute",

          top: -180,
          right: -200,

          width: 380,
          height: 380,

          borderRadius: "50%",

          backgroundColor:
            "rgba(139, 92, 246, 0.08)",

          filter: {
            xs: "blur(80px)",
            md: "blur(105px)",
          },

          pointerEvents: "none",
        },

        "@media (prefers-reduced-motion: reduce)": {
          "&, & *": {
            animationDuration:
              "0.01ms !important",

            animationIterationCount:
              "1 !important",

            scrollBehavior:
              "auto !important",
          },
        },
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,

          width: "100%",

          px: {
            xs: 2,
            sm: 3,
            md: 4,
          },
        }}
      >
        {/* Section introduction */}

        <Box
          sx={{
            maxWidth: 720,

            mx: "auto",

            mb: {
              xs: 4.5,
              sm: 5,
              md: 4.5,
            },

            textAlign: "center",
          }}
        >
          <Typography
            component="p"
            sx={{
              display: "inline-flex",
              alignItems: "center",

              gap: 0.9,

              m: 0,
              mb: 1.5,

              px: 1.7,
              py: 0.7,

              color: COLORS.accent,

              border:
                "1px solid rgba(56, 189, 248, 0.27)",

              borderRadius: 999,

              backgroundColor:
                "rgba(56, 189, 248, 0.065)",

              fontSize: {
                xs: "0.72rem",
                sm: "0.78rem",
              },

              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                width: 7,
                height: 7,

                flexShrink: 0,

                borderRadius: "50%",

                bgcolor: COLORS.accent,

                boxShadow:
                  "0 0 10px rgba(56, 189, 248, 0.8)",
              }}
            />

            Professional Growth
          </Typography>

          <Typography
            component="h2"
            id="experience-heading"
            sx={{
              m: 0,

              color: COLORS.white,

              fontSize: {
                xs: "2.4rem",
                sm: "2.9rem",
                md: "3.25rem",
                lg: "3.45rem",
              },

              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: {
                xs: "-0.035em",
                md: "-0.05em",
              },

              textWrap: "balance",
            }}
          >
            My{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(90deg, #38bdf8 0%, #00e5ff 30%, #8b5cf6 70%, #c047eb 100%)",

                backgroundClip: "text",
                WebkitBackgroundClip:
                  "text",

                WebkitTextFillColor:
                  "transparent",
              }}
            >
              Experience
            </Box>
          </Typography>

          <Box
            aria-hidden="true"
            sx={{
              width: 58,
              height: 3,

              mx: "auto",
              mt: 1.35,
              mb: 1.45,

              borderRadius: 999,

              background:
                "linear-gradient(90deg, #38bdf8, #8b5cf6, #c047eb)",

              boxShadow:
                "0 0 15px rgba(56, 189, 248, 0.5)",
            }}
          />

          <Typography
            component="p"
            sx={{
              m: 0,
              px: 1,

              color: COLORS.muted,

              fontSize: {
                xs: "0.91rem",
                sm: "1rem",
                md: "1.05rem",
              },

              fontWeight: 500,
              lineHeight: 1.7,

              textWrap: "balance",
            }}
          >
            My professional journey and the skills I&apos;ve gained along the
            way.
          </Typography>
        </Box>

        {/* Experience details and skills overview */}

        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              lg:
                "minmax(0, 1.55fr) minmax(350px, 0.95fr)",
            },

            alignItems: "stretch",

            width: "100%",
            minWidth: 0,

            gap: {
              xs: 2.5,
              sm: 3,
              lg: 3.2,
            },
          }}
        >
          {/* Main experience card */}

          <Paper
            component="article"
            elevation={0}
            aria-labelledby="experience-role-heading"
            sx={{
              ...sharedCardSx,

              p: {
                xs: 2.4,
                sm: 3,
                md: 3.5,
                lg: 3.7,
              },
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",

                left: 8,
                bottom: 5,

                width: 150,
                height: 100,

                opacity: 0.36,

                backgroundImage:
                  "radial-gradient(circle, rgba(56, 189, 248, 0.8) 1px, transparent 1.3px)",

                backgroundSize:
                  "13px 13px",

                WebkitMaskImage:
                  "linear-gradient(135deg, transparent 0%, black 78%)",

                maskImage:
                  "linear-gradient(135deg, transparent 0%, black 78%)",

                pointerEvents: "none",
              }}
            />

            <Box
              sx={{
                position: "relative",
                zIndex: 1,

                display: "grid",

                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm:
                    "110px minmax(0, 1fr)",
                  md:
                    "128px minmax(0, 1fr)",
                },

                alignItems: "start",

                width: "100%",
                minWidth: 0,

                gap: {
                  xs: 2,
                  sm: 2.5,
                  md: 3,
                },
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  display: "grid",
                  placeItems: "center",

                  width: {
                    xs: 94,
                    sm: 110,
                    md: 128,
                  },

                  height: {
                    xs: 94,
                    sm: 110,
                    md: 128,
                  },

                  mx: {
                    xs: "auto",
                    sm: 0,
                  },

                  border:
                    "1px solid rgba(56, 189, 248, 0.45)",

                  borderRadius: {
                    xs: "20px",
                    md: "24px",
                  },

                  background:
                    "radial-gradient(circle, rgba(56, 189, 248, 0.15), rgba(9, 14, 33, 0.85))",

                  boxShadow: `
                    0 0 27px rgba(56, 189, 248, 0.12),
                    inset 0 0 21px rgba(139, 92, 246, 0.1)
                  `,
                }}
              >
                <CodeRoundedIcon
                  sx={{
                    color: COLORS.accent,

                    fontSize: {
                      xs: 57,
                      sm: 68,
                      md: 76,
                    },

                    filter:
                      "drop-shadow(0 0 11px rgba(56, 189, 248, 0.48))",
                  }}
                />
              </Box>

              <Box
                sx={{
                  width: "100%",
                  minWidth: 0,
                }}
              >
                <Typography
                  component="h3"
                  id="experience-role-heading"
                  sx={{
                    m: 0,

                    color: COLORS.white,

                    fontSize: {
                      xs: "1.48rem",
                      sm: "1.7rem",
                      md: "1.88rem",
                      lg: "2rem",
                    },

                    fontWeight: 700,
                    lineHeight: 1.15,
                    letterSpacing: "-0.025em",

                    textAlign: {
                      xs: "center",
                      sm: "left",
                    },
                  }}
                >
                  Full-Stack Developer
                </Typography>

                <Typography
                  component="p"
                  sx={{
                    mt: 0.8,
                    mb: 0,

                    color:
                      COLORS.purpleBright,

                    fontSize: {
                      xs: "0.94rem",
                      sm: "1rem",
                      md: "1.06rem",
                    },

                    fontWeight: 600,
                    lineHeight: 1.4,

                    textAlign: {
                      xs: "center",
                      sm: "left",
                    },
                  }}
                >
                  Project-Based Experience
                </Typography>

                <Typography
                  component="p"
                  sx={{
                    mt: 1.3,
                    mb: 0,

                    color: COLORS.text,

                    fontSize: {
                      xs: "0.87rem",
                      sm: "0.93rem",
                      md: "0.97rem",
                      lg: "1rem",
                    },

                    fontWeight: 400,
                    lineHeight: 1.65,

                    textWrap: "pretty",
                    overflowWrap: "break-word",
                  }}
                >
                  Full-stack developer with hands-on experience building
                  responsive, database-driven web applications from concept to
                  deployment. Skilled in creating modern user interfaces,
                  developing RESTful APIs, integrating frontend and backend
                  systems, and implementing secure authentication, pagination,
                  and clean application architecture.
                </Typography>
              </Box>
            </Box>

            {/* Responsibilities are rendered as a semantic list. */}

            <Box
              component="ul"
              aria-label="Full-stack development responsibilities"
              sx={{
                position: "relative",
                zIndex: 1,

                display: "grid",

                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  md:
                    "repeat(2, minmax(0, 1fr))",
                },

                width: {
                  xs: "100%",
                  sm: "auto",
                },

                minWidth: 0,

                mt: {
                  xs: 2.7,
                  sm: 3,
                },

                mb: 0,
                ml: {
                  xs: 0,
                  sm: "135px",
                  md: "158px",
                },

                p: 0,

                gap: {
                  xs: 1.4,
                  md:
                    "1.45rem 2rem",
                  lg:
                    "1.45rem 2.6rem",
                },

                listStyle: "none",
              }}
            >
              {EXPERIENCE_POINTS.map(
                (point) => (
                  <ExperiencePoint
                    key={point}
                  >
                    {point}
                  </ExperiencePoint>
                ),
              )}
            </Box>
          </Paper>

          {/* Skills gained card */}

          <Paper
            component="aside"
            elevation={0}
            aria-labelledby="skills-gained-heading"
            sx={{
              ...sharedCardSx,

              p: {
                xs: 2.4,
                sm: 3,
                md: 3.4,
                lg: 3.6,
              },

              background: `
                radial-gradient(
                  circle at 100% 0%,
                  rgba(139, 92, 246, 0.12),
                  transparent 36%
                ),
                linear-gradient(
                  145deg,
                  rgba(9, 16, 34, 0.98),
                  rgba(4, 9, 22, 0.99)
                )
              `,
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",

                top: 0,
                right: 0,

                width: {
                  xs: 110,
                  sm: 145,
                },

                height: {
                  xs: 78,
                  sm: 105,
                },

                opacity: 0.32,

                backgroundImage:
                  "radial-gradient(circle, rgba(168, 85, 247, 0.9) 1px, transparent 1.3px)",

                backgroundSize:
                  "13px 13px",

                WebkitMaskImage:
                  "linear-gradient(315deg, transparent 0%, black 80%)",

                maskImage:
                  "linear-gradient(315deg, transparent 0%, black 80%)",

                pointerEvents: "none",
              }}
            />

            <Box
              sx={{
                position: "relative",
                zIndex: 1,

                width: "100%",
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",

                  gap: {
                    xs: 1.2,
                    sm: 1.5,
                  },

                  mb: {
                    xs: 2.5,
                    sm: 2.9,
                    md: 3,
                  },
                }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    display: "grid",
                    placeItems: "center",

                    width: 42,
                    height: 42,

                    flexShrink: 0,

                    color:
                      COLORS.purpleBright,

                    border:
                      "1px solid rgba(168, 85, 247, 0.3)",

                    borderRadius: "12px",

                    backgroundColor:
                      "rgba(168, 85, 247, 0.08)",

                    boxShadow:
                      "inset 0 0 18px rgba(168, 85, 247, 0.055)",
                  }}
                >
                  <TrendingUpRoundedIcon
                    sx={{
                      fontSize: 26,

                      filter:
                        "drop-shadow(0 0 7px rgba(146, 72, 255, 0.55))",
                    }}
                  />
                </Box>

                <Typography
                  component="h3"
                  id="skills-gained-heading"
                  sx={{
                    m: 0,

                    color: COLORS.white,

                    fontSize: {
                      xs: "1.3rem",
                      sm: "1.48rem",
                      md: "1.58rem",
                    },

                    fontWeight: 700,
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Skills Gained
                </Typography>
              </Box>

              <Box
                component="ul"
                aria-label="Technical proficiency gained through experience"
                sx={{
                  display: "grid",

                  width: "100%",
                  minWidth: 0,

                  gap: {
                    xs: 2.1,
                    sm: 2.3,
                    md: 2.4,
                    lg: 2.5,
                  },

                  m: 0,
                  p: 0,

                  listStyle: "none",
                }}
              >
                {SKILLS_GAINED.map(
                  (skill) => (
                    <SkillRow
                      key={skill.title}
                      title={skill.title}
                      value={skill.value}
                      Icon={skill.Icon}
                    />
                  ),
                )}
              </Box>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}

export default Experience;