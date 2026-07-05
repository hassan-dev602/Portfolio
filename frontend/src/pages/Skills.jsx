import React from "react";
import { Box, Container, Paper, Typography } from "@mui/material";

const skillsData = [
  {
    title: "Frontend",
    description: "Building modern and responsive user interfaces",
    accent: "#22D3EE",
    glow: "rgba(34, 211, 238, 0.13)",
    columns: 5,
    skills: [
      {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
    ],
  },
  {
    title: "Backend",
    description: "Developing secure and scalable server-side applications",
    accent: "#4ADE80",
    glow: "rgba(74, 222, 128, 0.13)",
    columns: 4,
    skills: [
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Django",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
        whiteIcon: true,
      },
      {
        name: "Django REST Framework",
        customIcon: "DRF",
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
    ],
  },
  {
    title: "Tools",
    description: "Tools that improve my development workflow",
    accent: "#A855F7",
    glow: "rgba(168, 85, 247, 0.15)",
    columns: 5,
    skills: [
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
        whiteIcon: true,
      },
      {
        name: "VS Code",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        name: "Postman",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      },
      {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
    ],
  },
];

const SkillIcon = ({ skill }) => {
  if (skill.customIcon) {
    return (
      <Box
        className="skill-icon"
        role="img"
        aria-label={`${skill.name} icon`}
        sx={{
          position: "relative",
          zIndex: 1,
          width: {
            xs: 43,
            sm: 47,
            md: 49,
          },
          height: {
            xs: 43,
            sm: 47,
            md: 49,
          },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          borderRadius: "12px",
          color: "#FFFFFF",
          fontWeight: 900,
          letterSpacing: "-0.5px",
          fontSize: {
            xs: "0.7rem",
            sm: "0.76rem",
          },
          background:
            "linear-gradient(145deg, #EF4444 0%, #991B1B 100%)",
          border: "1px solid rgba(255,255,255,0.18)",
          boxShadow:
            "0 6px 16px rgba(239,68,68,0.25), inset 0 1px 0 rgba(255,255,255,0.2)",
          transition: "transform 0.3s ease",
        }}
      >
        {skill.customIcon}
      </Box>
    );
  }

  return (
    <Box
      component="img"
      className="skill-icon"
      src={skill.icon}
      alt={`${skill.name} icon`}
      loading="lazy"
      sx={{
        position: "relative",
        zIndex: 1,
        width: {
          xs: 43,
          sm: 47,
          md: 49,
        },
        height: {
          xs: 43,
          sm: 47,
          md: 49,
        },
        objectFit: "contain",
        flexShrink: 0,
        filter: skill.whiteIcon
          ? "invert(1) brightness(2)"
          : "drop-shadow(0 5px 7px rgba(0,0,0,0.3))",
        transition: "transform 0.3s ease",
      }}
    />
  );
};

const SkillCard = ({ skill, accent }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        position: "relative",
        minWidth: 0,
        height: {
          xs: 112,
          sm: 116,
          md: 112,
          lg: 116,
        },
        px: {
          xs: 1,
          sm: 1.2,
        },
        py: 1.25,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1.1,
        overflow: "hidden",
        cursor: "pointer",
        borderRadius: {
          xs: "14px",
          sm: "15px",
        },
        background:
          "linear-gradient(145deg, rgba(18,23,43,0.98), rgba(7,10,25,0.99))",
        border: "1px solid rgba(139,92,246,0.14)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.035), 0 7px 20px rgba(0,0,0,0.22)",
        transition:
          "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",

        "&::before": {
          content: '""',
          position: "absolute",
          width: 85,
          height: 85,
          top: -52,
          right: -44,
          borderRadius: "50%",
          background: `${accent}25`,
          filter: "blur(16px)",
          transition: "all 0.3s ease",
        },

        "&::after": {
          content: '""',
          position: "absolute",
          left: "20%",
          bottom: 0,
          width: "60%",
          height: "2px",
          opacity: 0,
          borderRadius: "10px",
          background: `linear-gradient(
            90deg,
            transparent,
            ${accent},
            transparent
          )`,
          transition: "opacity 0.3s ease",
        },

        "&:hover": {
          transform: "translateY(-6px)",
          borderColor: `${accent}99`,
          boxShadow: `
            0 15px 30px rgba(0,0,0,0.38),
            0 0 22px ${accent}28
          `,
        },

        "&:hover::before": {
          width: 110,
          height: 110,
          background: `${accent}3D`,
        },

        "&:hover::after": {
          opacity: 1,
        },

        "&:hover .skill-icon": {
          transform: "scale(1.12)",
        },

        "@media (hover: none)": {
          "&:hover": {
            transform: "none",
          },

          "&:hover .skill-icon": {
            transform: "none",
          },
        },
      }}
    >
      <SkillIcon skill={skill} />

      <Typography
        component="p"
        sx={{
          position: "relative",
          zIndex: 1,
          m: 0,
          maxWidth: "100%",
          color: "#F5F5F7",
          textAlign: "center",
          fontWeight: 500,
          lineHeight: 1.25,
          fontSize: {
            xs: "0.76rem",
            sm: "0.83rem",
            md: "0.87rem",
          },
          whiteSpace:
            skill.name === "Django REST Framework"
              ? "normal"
              : {
                  xs: "normal",
                  sm: "nowrap",
                },
        }}
      >
        {skill.name}
      </Typography>
    </Paper>
  );
};

const SkillCategory = ({ category, index }) => {
  return (
    <Box
      component="article"
      sx={{
        position: "relative",
        overflow: "hidden",
        display: {
          xs: "block",
          md: "grid",
        },
        gridTemplateColumns: {
          md: "200px minmax(0, 1fr)",
          lg: "215px minmax(0, 1fr)",
        },
        alignItems: "center",
        columnGap: {
          md: 2.2,
          lg: 2.7,
        },
        p: {
          xs: 1.5,
          sm: 1.75,
          md: 1.55,
          lg: 1.7,
        },
        borderRadius: {
          xs: "18px",
          md: "20px",
        },
        border: "1px solid rgba(132,76,231,0.45)",
        background:
          "linear-gradient(120deg, rgba(17,20,41,0.93), rgba(4,7,20,0.91))",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.03), 0 11px 32px rgba(0,0,0,0.23)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",

        "&:hover": {
          borderColor: `${category.accent}78`,
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.04),
            0 14px 36px rgba(0,0,0,0.28),
            0 0 26px ${category.glow}
          `,
        },

        "&::before": {
          content: '""',
          position: "absolute",
          width: 220,
          height: 220,
          left: -125,
          top: "50%",
          transform: "translateY(-50%)",
          borderRadius: "50%",
          background: category.glow,
          filter: "blur(50px)",
          pointerEvents: "none",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: {
            xs: "row",
            md: "column",
          },
          alignItems: {
            xs: "center",
            md: "flex-start",
          },
          justifyContent: {
            xs: "space-between",
            md: "center",
          },
          minHeight: {
            md: 112,
          },
          px: {
            xs: 0.3,
            md: 1,
          },
          mb: {
            xs: 1.7,
            md: 0,
          },
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 0.55,
            }}
          >
            <Box
              sx={{
                width: 9,
                height: 9,
                flexShrink: 0,
                borderRadius: "50%",
                background: category.accent,
                boxShadow: `0 0 15px ${category.accent}`,
              }}
            />

            <Typography
              component="h2"
              sx={{
                m: 0,
                color: "#FFFFFF",
                fontWeight: 750,
                lineHeight: 1.2,
                fontSize: {
                  xs: "1.06rem",
                  sm: "1.14rem",
                  md: "1.2rem",
                  lg: "1.25rem",
                },
              }}
            >
              {category.title}
            </Typography>
          </Box>

          <Typography
            component="p"
            sx={{
              m: 0,
              maxWidth: {
                xs: 240,
                md: 185,
              },
              color: "#81889A",
              lineHeight: 1.5,
              fontSize: {
                xs: "0.71rem",
                sm: "0.77rem",
              },
              pl: {
                xs: 2.1,
                md: 0,
              },
              mt: {
                md: 0.55,
              },
            }}
          >
            {category.description}
          </Typography>
        </Box>

        <Typography
          aria-hidden="true"
          sx={{
            display: {
              xs: "block",
              md: "none",
            },
            color: `${category.accent}80`,
            fontWeight: 800,
            fontSize: "1.3rem",
          }}
        >
          0{index + 1}
        </Typography>
      </Box>

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
            md: `repeat(${category.columns}, minmax(0, 1fr))`,
          },
          gap: {
            xs: 1.15,
            sm: 1.35,
            md: 1.45,
            lg: 1.55,
          },
        }}
      >
        {category.skills.map((skill) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            accent={category.accent}
          />
        ))}
      </Box>
    </Box>
  );
};

const Skills = () => {
  return (
    <Box
      id="skills"
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        minHeight: {
          xs: "auto",
          md: "calc(100vh - 70px)",
        },
        scrollMarginTop: "70px",
        background:
          "radial-gradient(circle at 50% 0%, rgba(84,45,181,0.17), transparent 36%), #020511",
        pt: {
          xs: 7,
          sm: 8,
          md: 6.5,
          lg: 7,
        },
        pb: {
          xs: 6,
          sm: 6.5,
          md: 5.5,
          lg: 6,
        },

        "&::before": {
          content: '""',
          position: "absolute",
          width: 450,
          height: 450,
          left: -310,
          top: "8%",
          borderRadius: "50%",
          background: "rgba(99,48,207,0.15)",
          filter: "blur(115px)",
          pointerEvents: "none",
        },

        "&::after": {
          content: '""',
          position: "absolute",
          width: 450,
          height: 450,
          right: -310,
          bottom: 0,
          borderRadius: "50%",
          background: "rgba(80,48,183,0.14)",
          filter: "blur(115px)",
          pointerEvents: "none",
        },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1280px",
          mx: "auto",
          px: {
            xs: 2,
            sm: 3,
            md: 4,
          },
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            mb: {
              xs: 4.5,
              sm: 5,
              md: 4,
            },
          }}
        >
          <Typography
            component="h1"
            sx={{
              m: 0,
              color: "#FFFFFF",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: {
                xs: "-1px",
                md: "-1.7px",
              },
              fontSize: {
                xs: "2.25rem",
                sm: "2.8rem",
                md: "3.1rem",
                lg: "3.2rem",
              },
            }}
          >
            My{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(90deg, #5968F7 0%, #7B5BFF 48%, #C047EB 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Skills
            </Box>
          </Typography>

          <Box
            sx={{
              width: 56,
              height: 3,
              mx: "auto",
              mt: 1.1,
              mb: 1.15,
              borderRadius: "10px",
              background: "linear-gradient(90deg, #5965F6, #BF46ED)",
              boxShadow: "0 0 14px rgba(151,65,246,0.85)",
            }}
          />

          <Typography
            component="p"
            sx={{
              m: 0,
              px: 1,
              color: "#9298A9",
              lineHeight: 1.65,
              fontSize: {
                xs: "0.84rem",
                sm: "0.96rem",
              },
            }}
          >
            Technologies and tools I use to build modern applications.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: {
              xs: 3.2,
              sm: 3.5,
              md: 3,
              lg: 3.2,
            },
          }}
        >
          {skillsData.map((category, index) => (
            <SkillCategory
              key={category.title}
              category={category}
              index={index}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Skills;