import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";

import {
  WavingHandRounded,
  BoltRounded,
  LightbulbOutlined,
  CodeRounded,
  PersonOutlineRounded,
  EmailOutlined,
  LocationOnOutlined,
  WorkOutlineRounded,
  DownloadRounded,
  StorageRounded,
  LinkRounded,
} from "@mui/icons-material";

const NAVBAR_HEIGHT = 106;

const aboutPoints = [
  {
    icon: <BoltRounded />,
    text: "I build fast, responsive, and scalable web applications.",
  },
  {
    icon: <LightbulbOutlined />,
    text: "I enjoy turning creative ideas into polished digital products.",
  },
  {
    icon: <CodeRounded />,
    text: "I focus on clean code, strong performance, and user experience.",
  },
];

const personalInfo = [
  {
    icon: <PersonOutlineRounded />,
    label: "Name",
    value: "Hassan",
    color: "#a855f7",
  },
  {
    icon: <EmailOutlined />,
    label: "Email",
    value: "hashmih423@gmail.com",
    color: "#3b82f6",
  },
  {
    icon: <LocationOnOutlined />,
    label: "Location",
    value: "Pakistan",
    color: "#22c55e",
  },
  {
    icon: <WorkOutlineRounded />,
    label: "Experience",
    value: "2+ Years",
    color: "#a855f7",
  },
];

const services = [
  {
    icon: <CodeRounded />,
    title: "Frontend Development",
    description:
      "Building responsive, modern, and interactive user interfaces.",
    color: "#c45cff",
  },
  {
    icon: <StorageRounded />,
    title: "Backend Development",
    description:
      "Creating secure server-side logic, authentication, and REST APIs.",
    color: "#53e353",
  },
  {
    icon: <LinkRounded />,
    title: "API Integration",
    description:
      "Connecting external APIs and third-party services seamlessly.",
    color: "#28a8ff",
  },
];

const IconCircle = ({ children, color = "#a855f7", size = 44 }) => (
  <Box
    sx={{
      width: size,
      height: size,
      minWidth: size,
      flexShrink: 0,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color,
      border: `1px solid ${color}60`,
      backgroundColor: `${color}14`,

      "& svg": {
        fontSize: size * 0.5,
      },
    }}
  >
    {children}
  </Box>
);

const cardStyle = {
  borderRadius: "14px",
  border: "1px solid rgba(148, 163, 184, 0.17)",
  background:
    "linear-gradient(145deg, rgba(13, 17, 35, 0.9), rgba(5, 9, 21, 0.95))",
  transition:
    "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
};

const About = () => {
  return (
    <Box
      component="section"
      id="about"
      sx={{
        width: "100%",

        minHeight: {
          xs: "auto",
          lg: `calc(100dvh - ${NAVBAR_HEIGHT}px)`,
        },

        display: "flex",

        alignItems: {
          xs: "flex-start",
          lg: "center",
        },

        px: {
          xs: 1.5,
          sm: 2,
          md: 2.5,
          lg: 3,
        },

        py: {
          xs: 2.5,
          sm: 3,
          lg: 1.5,
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1660px",
          mx: "auto",
          position: "relative",
          overflow: "hidden",

          px: {
            xs: 2,
            sm: 3,
            md: 4,
            lg: 4.5,
            xl: 5,
          },

          py: {
            xs: 3,
            sm: 3.5,
            lg: 2.5,
          },

          borderRadius: {
            xs: "18px",
            md: "24px",
          },

          background:
            "linear-gradient(145deg, rgba(5, 9, 21, 0.99), rgba(2, 5, 15, 0.99))",

          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.28)",
        }}
      >
        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1.08fr) minmax(440px, 0.92fr)",
            },

            gap: {
              xs: 5,
              md: 6,
              lg: 5,
              xl: 6,
            },

            alignItems: "center",
          }}
        >
          {/* Left Content */}

          <Box sx={{ minWidth: 0 }}>
            <Box
              sx={{
                width: "fit-content",
                display: "flex",
                alignItems: "center",
                gap: 0.9,
                px: 1.8,
                py: 0.7,
                mb: 1.5,
                borderRadius: "999px",
                border: "1px solid rgba(168, 85, 247, 0.72)",
                backgroundColor: "rgba(9, 12, 25, 0.84)",
              }}
            >
              <WavingHandRounded
                sx={{
                  color: "#facc15",
                  fontSize: 19,
                }}
              />

              <Typography
                sx={{
                  color: "#f1f5f9",
                  fontWeight: 600,

                  fontSize: {
                    xs: "0.84rem",
                    sm: "0.94rem",
                  },
                }}
              >
                Hello, I&apos;m Hassan
              </Typography>
            </Box>

            <Typography
              component="h1"
              sx={{
                m: 0,
                color: "#ffffff",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.045em",

                fontSize: {
                  xs: "3rem",
                  sm: "3.7rem",
                  md: "4rem",
                  lg: "clamp(3.3rem, 3.9vw, 4.3rem)",
                },
              }}
            >
              About Me
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color: "#aeb2bd",
                fontWeight: 500,
                lineHeight: 1.5,

                fontSize: {
                  xs: "0.98rem",
                  sm: "1.1rem",
                },
              }}
            >
              Who I am and what I do.
            </Typography>

            <Typography
              component="h2"
              sx={{
                mt: {
                  xs: 2.6,
                  lg: 2,
                },

                maxWidth: 780,
                color: "#f8fafc",
                fontWeight: 700,
                lineHeight: 1.32,
                overflowWrap: "break-word",

                fontSize: {
                  xs: "1.58rem",
                  sm: "1.85rem",
                  md: "2.05rem",
                  lg: "clamp(1.7rem, 2vw, 2.08rem)",
                },
              }}
            >
              I&apos;m Hassan, a passionate full stack developer based in{" "}
              <Box
                component="span"
                sx={{
                  fontWeight: 800,
                  background:
                    "linear-gradient(90deg, #5b73ff, #a855f7)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Pakistan
              </Box>
              .
            </Typography>

            <Stack spacing={1.15} sx={{ mt: 2.1 }}>
              {aboutPoints.map((item) => (
                <Stack
                  key={item.text}
                  direction="row"
                  alignItems="center"
                  spacing={1.4}
                  sx={{ minWidth: 0 }}
                >
                  <IconCircle size={42}>{item.icon}</IconCircle>

                  <Typography
                    sx={{
                      color: "#d8dbe3",
                      fontWeight: 500,
                      lineHeight: 1.5,
                      overflowWrap: "break-word",

                      fontSize: {
                        xs: "0.9rem",
                        sm: "0.97rem",
                        md: "1.01rem",
                      },
                    }}
                  >
                    {item.text}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            {/* Personal Information */}

            <Box
              sx={{
                mt: 2.3,
                display: "grid",

                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },

                gap: 1.2,
              }}
            >
              {personalInfo.map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    ...cardStyle,
                    minWidth: 0,
                    minHeight: 78,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.3,

                    px: {
                      xs: 1.4,
                      sm: 1.65,
                    },

                    py: 1.1,
                    overflow: "hidden",

                    "&:hover": {
                      transform: "translateY(-3px)",
                      borderColor: `${item.color}75`,
                      boxShadow: `0 10px 26px ${item.color}14`,
                    },
                  }}
                >
                  <IconCircle color={item.color} size={44}>
                    {item.icon}
                  </IconCircle>

                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography
                      sx={{
                        color: "#a4a8b3",
                        mb: 0.15,
                        lineHeight: 1.25,
                        fontWeight: 500,

                        fontSize: {
                          xs: "0.76rem",
                          sm: "0.81rem",
                        },
                      }}
                    >
                      {item.label}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#ffffff",
                        fontWeight: 700,
                        lineHeight: 1.35,
                        overflowWrap: "anywhere",

                        fontSize: {
                          xs:
                            item.label === "Email"
                              ? "0.83rem"
                              : "0.98rem",

                          sm:
                            item.label === "Email"
                              ? "0.89rem"
                              : "1.03rem",
                        },
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Resume Button */}

            <Button
              component="a"
              href="/Hassan-Resume.pdf"
              download
              variant="contained"
              startIcon={<DownloadRounded />}
              sx={{
                mt: 2,

                width: {
                  xs: "100%",
                  sm: "auto",
                },

                minWidth: {
                  sm: 225,
                },

                px: 3.2,
                py: 1.05,
                borderRadius: "10px",
                color: "#ffffff",
                textTransform: "none",
                fontSize: "0.95rem",
                fontWeight: 700,

                background:
                  "linear-gradient(90deg, #6538ff, #7c3aed, #9333ea)",

                boxShadow:
                  "0 10px 26px rgba(124, 58, 237, 0.32)",

                transition:
                  "transform 0.25s ease, box-shadow 0.25s ease",

                "&:hover": {
                  transform: "translateY(-2px)",

                  background:
                    "linear-gradient(90deg, #7548ff, #8b4af0, #a63bf0)",

                  boxShadow:
                    "0 14px 32px rgba(124, 58, 237, 0.46)",
                },
              }}
            >
              Download Resume
            </Button>
          </Box>

          {/* Right Content */}

          <Box sx={{ minWidth: 0 }}>
            {/* Profile Image */}

            <Box
              sx={{
                width: "100%",

                maxWidth: {
                  xs: 410,
                  sm: 465,
                  lg: 445,
                  xl: 475,
                },

                mx: "auto",

                mb: {
                  xs: 4,
                  lg: 2.2,
                },

                p: "3px",

                borderRadius: {
                  xs: "22px",
                  sm: "26px",
                },

                background:
                  "linear-gradient(135deg, #4d71ff, #a83fff, #5947ff)",

                boxShadow:
                  "0 0 28px rgba(83, 79, 255, 0.48), 0 0 52px rgba(124, 58, 237, 0.22)",
              }}
            >
              <Box
                sx={{
                  width: "100%",

                  height: {
                    xs: 380,
                    sm: 440,
                    lg: 390,
                    xl: 425,
                  },

                  "@media (min-width: 1200px) and (max-height: 800px)": {
                    height: 325,
                  },

                  position: "relative",
                  overflow: "hidden",

                  borderRadius: {
                    xs: "19px",
                    sm: "23px",
                  },

                  background:
                    "radial-gradient(circle at 50% 10%, #35269d, #181050 43%, #030611 100%)",
                }}
              >
                <Box
                  component="img"
                  src="/about-pic.jpeg"
                  alt="Hassan - Full Stack Developer"
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "cover",

                    objectPosition: {
                      xs: "center 18%",
                      sm: "center 16%",
                      lg: "center 15%",
                    },

                    transform: "scale(1.035)",

                    filter:
                      "contrast(1.04) brightness(1.03) saturate(1.05)",

                    transition:
                      "transform 0.45s ease, filter 0.45s ease",

                    "&:hover": {
                      transform: "scale(1.065)",

                      filter:
                        "contrast(1.05) brightness(1.05) saturate(1.07)",
                    },
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",

                    background:
                      "linear-gradient(to top, rgba(3, 6, 17, 0.25), transparent 32%)",
                  }}
                />
              </Box>
            </Box>

            {/* Services Timeline */}

            <Box
              sx={{
                position: "relative",

                pl: {
                  xs: 0,
                  sm: 4.5,
                },

                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 25,
                  bottom: 25,
                  left: 16,
                  width: "1px",

                  display: {
                    xs: "none",
                    sm: "block",
                  },

                  background:
                    "linear-gradient(to bottom, transparent, #7555ff 12%, #7555ff 88%, transparent)",

                  boxShadow:
                    "0 0 10px rgba(117, 85, 255, 0.72)",
                },
              }}
            >
              <Stack spacing={1}>
                {services.map((service) => (
                  <Box
                    key={service.title}
                    sx={{
                      position: "relative",
                      minWidth: 0,
                    }}
                  >
                    {/* Timeline Dot */}

                    <Box
                      sx={{
                        position: "absolute",
                        left: -37,
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: 16,
                        height: 16,
                        borderRadius: "50%",

                        display: {
                          xs: "none",
                          sm: "block",
                        },

                        backgroundColor: "#7447ff",
                        border: "3px solid #9c7cff",

                        boxShadow:
                          "0 0 0 4px rgba(116, 71, 255, 0.16), 0 0 16px rgba(116, 71, 255, 0.95)",

                        "&::after": {
                          content: '""',
                          position: "absolute",
                          top: "50%",
                          left: 13,
                          width: 20,
                          height: "1px",

                          backgroundColor:
                            "rgba(117, 85, 255, 0.68)",
                        },
                      }}
                    />

                    {/* Service Card */}

                    <Box
                      sx={{
                        ...cardStyle,
                        minWidth: 0,

                        minHeight: {
                          xs: 84,
                          sm: 86,
                          lg: 80,
                        },

                        display: "flex",
                        alignItems: "center",
                        gap: 1.4,

                        px: {
                          xs: 1.4,
                          sm: 1.6,
                        },

                        py: {
                          xs: 1.15,
                          lg: 1.05,
                        },

                        overflow: "hidden",

                        "&:hover": {
                          transform: {
                            xs: "translateY(-3px)",
                            sm: "translateX(4px)",
                          },

                          borderColor: `${service.color}75`,
                          boxShadow: `0 10px 27px ${service.color}13`,
                        },
                      }}
                    >
                      <IconCircle color={service.color} size={44}>
                        {service.icon}
                      </IconCircle>

                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          component="h3"
                          sx={{
                            color: "#ffffff",
                            fontWeight: 700,
                            lineHeight: 1.3,
                            mb: 0.25,
                            overflowWrap: "break-word",

                            fontSize: {
                              xs: "0.95rem",
                              sm: "1.02rem",
                            },
                          }}
                        >
                          {service.title}
                        </Typography>

                        <Typography
                          sx={{
                            color: "#b1b6c5",
                            lineHeight: 1.42,
                            fontWeight: 500,
                            overflowWrap: "break-word",

                            fontSize: {
                              xs: "0.77rem",
                              sm: "0.83rem",
                            },
                          }}
                        >
                          {service.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default About;