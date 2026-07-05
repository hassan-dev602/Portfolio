import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";

import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";

const COLORS = {
  background: "#020511",
  white: "#ffffff",
  muted: "#94a3b8",
  accent: "#38bdf8",
};

const NAVBAR_HEIGHT = {
  xs: 82,
  sm: 88,
  md: 94,
};

const SERVICES = [
  {
    title: "Web Development",
    description:
      "Custom responsive websites built for speed and usability.",
    Icon: CodeRoundedIcon,
    color: "#a855f7",
  },
  {
    title: "Frontend Development",
    description:
      "Modern interfaces with React, Material UI, and JavaScript.",
    Icon: DataObjectRoundedIcon,
    color: "#22d3ee",
  },
  {
    title: "Backend Development",
    description:
      "Secure server-side applications, APIs, and databases.",
    Icon: DnsRoundedIcon,
    color: "#4ade80",
  },
  {
    title: "API Integration",
    description:
      "Third-party APIs, payment gateways, and automation.",
    Icon: HubRoundedIcon,
    color: "#60a5fa",
  },
  {
    title: "Database Design",
    description:
      "Well-structured databases for performance and scale.",
    Icon: StorageRoundedIcon,
    color: "#a855f7",
  },
  {
    title: "Bug Fixing & Optimization",
    description:
      "Fix issues, improve speed, and polish user experience.",
    Icon: BugReportRoundedIcon,
    color: "#818cf8",
  },
];

const createServiceHeadingId = (title) =>
  `service-${title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

function ServiceCard({ service, index }) {
  const { title, description, Icon, color } = service;
  const headingId = createServiceHeadingId(title);

  return (
    <Card
      component="li"
      aria-labelledby={headingId}
      elevation={0}
      sx={{
        position: "relative",

        display: "flex",
        flexDirection: "column",

        minWidth: 0,

        minHeight: {
          xs: 190,
          sm: 198,
          md: 205,
        },

        overflow: "hidden",

        border:
          "1px solid rgba(148, 163, 184, 0.15)",

        borderRadius: {
          xs: "17px",
          sm: "19px",
        },

        background: `
          radial-gradient(
            circle at 90% 5%,
            ${color}18 0%,
            transparent 36%
          ),
          linear-gradient(
            145deg,
            rgba(13, 19, 37, 0.98),
            rgba(4, 8, 20, 0.99)
          )
        `,

        boxShadow: `
          inset 0 1px 0 rgba(255, 255, 255, 0.035),
          0 12px 30px rgba(0, 0, 0, 0.24)
        `,

        transition:
          "transform 280ms ease, border-color 280ms ease, box-shadow 280ms ease",

        "&::before": {
          content: '""',
          position: "absolute",

          top: -75,
          right: -65,

          width: 150,
          height: 150,

          borderRadius: "50%",

          backgroundColor: `${color}14`,
          filter: "blur(18px)",

          transition:
            "transform 350ms ease, background-color 350ms ease",

          pointerEvents: "none",
        },

        "&::after": {
          content: '""',
          position: "absolute",

          right: 0,
          bottom: 0,
          left: 0,

          height: 2,
          opacity: 0,

          background: `linear-gradient(
            90deg,
            transparent,
            ${color},
            transparent
          )`,

          transition: "opacity 280ms ease",

          pointerEvents: "none",
        },

        "&:hover": {
          transform: "translateY(-6px)",

          borderColor: `${color}78`,

          boxShadow: `
            inset 0 1px 0 rgba(255, 255, 255, 0.04),
            0 20px 42px rgba(0, 0, 0, 0.36),
            0 0 26px ${color}1c
          `,
        },

        "&:hover::before": {
          backgroundColor: `${color}24`,
          transform: "scale(1.16)",
        },

        "&:hover::after": {
          opacity: 1,
        },

        "&:hover .service-icon": {
          transform:
            "translateY(-2px) scale(1.05)",
        },

        "@media (hover: none)": {
          "&:hover": {
            transform: "none",
          },

          "&:hover::before": {
            transform: "none",
          },

          "&:hover::after": {
            opacity: 0,
          },

          "&:hover .service-icon": {
            transform: "none",
          },
        },

        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",

          "&::before, &::after, & .service-icon": {
            transition: "none",
          },

          "&:hover": {
            transform: "none",
          },

          "&:hover::before": {
            transform: "none",
          },

          "&:hover .service-icon": {
            transform: "none",
          },
        },
      }}
    >
      <CardContent
        sx={{
          position: "relative",
          zIndex: 1,

          display: "flex",
          flexDirection: "column",

          flex: 1,

          p: {
            xs: 1.7,
            sm: 1.9,
            md: 2,
          },

          "&:last-child": {
            pb: {
              xs: 1.7,
              sm: 1.9,
              md: 2,
            },
          },
        }}
      >
        <Typography
          component="span"
          aria-hidden="true"
          sx={{
            position: "absolute",

            top: {
              xs: 14,
              sm: 15,
            },

            right: {
              xs: 15,
              sm: 17,
            },

            color: `${color}55`,

            fontSize: {
              xs: "0.67rem",
              sm: "0.71rem",
            },

            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.12em",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </Typography>

        <Box
          className="service-icon"
          aria-hidden="true"
          sx={{
            display: "grid",
            placeItems: "center",

            width: {
              xs: 46,
              sm: 49,
              md: 52,
            },

            height: {
              xs: 46,
              sm: 49,
              md: 52,
            },

            mb: {
              xs: 1.15,
              md: 1.3,
            },

            flexShrink: 0,

            color,

            border: `1px solid ${color}58`,

            borderRadius: {
              xs: "13px",
              sm: "15px",
            },

            background: `linear-gradient(
              145deg,
              ${color}20,
              ${color}0a
            )`,

            boxShadow: `
              inset 0 0 22px ${color}13,
              0 8px 20px rgba(0, 0, 0, 0.26),
              0 0 18px ${color}10
            `,

            transition: "transform 280ms ease",

            "& svg": {
              fontSize: {
                xs: 23,
                sm: 25,
                md: 27,
              },

              filter: `drop-shadow(
                0 0 7px ${color}65
              )`,
            },
          }}
        >
          <Icon />
        </Box>

        <Typography
          component="h3"
          id={headingId}
          sx={{
            m: 0,

            mb: {
              xs: 0.55,
              sm: 0.65,
            },

            maxWidth: "90%",

            color: COLORS.white,

            fontSize: {
              xs: "1rem",
              sm: "1.07rem",
              md: "1.1rem",
            },

            fontWeight: 700,
            lineHeight: 1.22,
            letterSpacing: "-0.02em",

            overflowWrap: "break-word",
          }}
        >
          {title}
        </Typography>

        <Typography
          component="p"
          sx={{
            m: 0,

            color: "#a8b0c0",

            fontSize: {
              xs: "0.8rem",
              sm: "0.83rem",
              md: "0.86rem",
            },

            fontWeight: 400,
            lineHeight: 1.42,

            textWrap: "pretty",
            overflowWrap: "break-word",
          }}
        >
          {description}
        </Typography>

        <Box
          aria-hidden="true"
          sx={{
            display: "flex",
            alignItems: "center",

            gap: 0.7,

            mt: "auto",
            pt: 0.9,
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,

              borderRadius: "50%",

              backgroundColor: color,

              boxShadow: `0 0 9px ${color}`,
            }}
          />

          <Box
            sx={{
              width: 30,
              height: 1,

              background: `linear-gradient(
                90deg,
                ${color},
                transparent
              )`,
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}

function Services() {
  return (
    <Box
      component="section"
      aria-labelledby="services-heading"
      sx={{
        position: "relative",

        display: "flex",

        /*
         * Keeps the section content at the top
         * so the top padding is clearly applied.
         */
        alignItems: "flex-start",

        width: "100%",

        minHeight: {
          xs: "auto",
          lg: `calc(100vh - ${NAVBAR_HEIGHT.md}px)`,
        },

        overflow: "hidden",

        background: `
          radial-gradient(
            circle at 50% 0%,
            rgba(56, 189, 248, 0.09),
            transparent 33%
          ),
          radial-gradient(
            circle at 88% 80%,
            rgba(168, 85, 247, 0.11),
            transparent 35%
          ),
          ${COLORS.background}
        `,

        /*
         * Top padding set to 7.
         * Bottom padding remains compact for visibility.
         */
        pt: 7,

        pb: {
          xs: 5,
          sm: 5.5,
          md: 5.5,
          lg: 4.5,
        },

        "@supports (height: 100svh)": {
          minHeight: {
            xs: "auto",
            lg: `calc(100svh - ${NAVBAR_HEIGHT.md}px)`,
          },
        },

        "&::before": {
          content: '""',
          position: "absolute",

          top: "8%",
          left: -270,

          width: 430,
          height: 430,

          borderRadius: "50%",

          backgroundColor:
            "rgba(56, 189, 248, 0.09)",

          filter: {
            xs: "blur(80px)",
            md: "blur(115px)",
          },

          pointerEvents: "none",
        },

        "&::after": {
          content: '""',
          position: "absolute",

          right: -280,
          bottom: "-8%",

          width: 450,
          height: 450,

          borderRadius: "50%",

          backgroundColor:
            "rgba(168, 85, 247, 0.12)",

          filter: {
            xs: "blur(80px)",
            md: "blur(120px)",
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
        <Box
          sx={{
            maxWidth: 680,

            mx: "auto",

            mb: {
              xs: 3,
              sm: 3.4,
              md: 3.8,
              lg: 4,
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
              mb: 1.2,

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

            What I Do
          </Typography>

          <Typography
            component="h2"
            id="services-heading"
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
                  "linear-gradient(90deg, #38bdf8 0%, #00e5ff 35%, #8b5cf6 72%, #c047eb 100%)",

                backgroundClip: "text",
                WebkitBackgroundClip: "text",

                WebkitTextFillColor:
                  "transparent",
              }}
            >
              Services
            </Box>
          </Typography>

          <Box
            aria-hidden="true"
            sx={{
              width: 58,
              height: 3,

              mx: "auto",
              mt: 1.35,

              borderRadius: 999,

              background:
                "linear-gradient(90deg, #38bdf8, #8b5cf6, #c047eb)",

              boxShadow:
                "0 0 15px rgba(56, 189, 248, 0.5)",
            }}
          />
        </Box>

        <Box
          component="ul"
          aria-label="Available development services"
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm:
                "repeat(2, minmax(0, 1fr))",
              lg:
                "repeat(3, minmax(0, 1fr))",
            },

            gap: {
              xs: 1.7,
              sm: 2,
              md: 2.2,
              lg: 2.4,
            },

            m: 0,
            p: 0,

            listStyle: "none",
          }}
        >
          {SERVICES.map(
            (service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index}
              />
            ),
          )}
        </Box>
      </Container>
    </Box>
  );
}

export default Services;