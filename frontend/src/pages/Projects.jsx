import { memo, useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";

import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  IconButton,
  Modal,
  Pagination,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";

import {
  CloseRounded,
  FolderOffOutlined,
  GitHub,
  ImageNotSupportedOutlined,
  OpenInNewRounded,
  ReadMoreRounded,
  RefreshRounded,
} from "@mui/icons-material";

const API_URL = "http://127.0.0.1:8000/api/projects/";
const API_ORIGIN = "http://127.0.0.1:8000";
const PROJECTS_PER_PAGE = 3;
// Fallback values are used only when a fixed/sticky navbar cannot be detected.
const MOBILE_HEADER_FALLBACK = 76;
const DESKTOP_HEADER_FALLBACK = 88;
const MOBILE_NAVBAR_GAP = 20;
const DESKTOP_NAVBAR_GAP = 30;

const CARD_BUTTON_STYLES = {
  minHeight: 40,
  width: "100%",
  minWidth: 0,
  px: 1.5,
  borderRadius: "11px",
  textTransform: "none",
  fontSize: { xs: "0.79rem", sm: "0.81rem" },
  fontWeight: 800,
  whiteSpace: "nowrap",
  transition:
    "transform 180ms ease, border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease",
  "&:hover": {
    transform: "translateY(-2px)",
  },
  "&:active": {
    transform: "translateY(0) scale(0.98)",
  },
  "&:focus-visible": {
    outline: "3px solid rgba(96,165,250,0.5)",
    outlineOffset: 2,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
    "&:active": { transform: "none" },
  },
};

const getProjectTitle = (project) =>
  String(project?.title || "Untitled Project").trim();

const getProjectDescription = (project) =>
  String(project?.description || "No project description is available yet.").trim();

const ImageFallback = memo(function ImageFallback({ minHeight = 170 }) {
  return (
    <Box
      role="img"
      aria-label="Project image unavailable"
      sx={{
        width: "100%",
        height: "100%",
        minHeight,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0.8,
        color: "rgba(226,232,240,0.6)",
        background:
          "linear-gradient(145deg, rgba(15,28,58,0.98), rgba(3,8,20,0.99))",
      }}
    >
      <ImageNotSupportedOutlined
        sx={{ fontSize: 42, color: "rgba(96,165,250,0.78)" }}
      />
      <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
        Image unavailable
      </Typography>
    </Box>
  );
});

const ProjectsSkeleton = memo(function ProjectsSkeleton() {
  return (
    <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
      {Array.from({ length: PROJECTS_PER_PAGE }).map((_, index) => (
        <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card
            sx={{
              height: "100%",
              overflow: "hidden",
              border: "1px solid rgba(148,163,184,0.17)",
              borderRadius: "18px",
              background:
                "linear-gradient(150deg, rgba(10,16,31,0.96), rgba(3,8,19,0.99))",
              boxShadow: "0 20px 55px rgba(0,0,0,0.28)",
            }}
          >
            <Skeleton
              variant="rectangular"
              animation="wave"
              sx={{
                width: "100%",
                aspectRatio: "16 / 8.5",
                bgcolor: "rgba(148,163,184,0.1)",
              }}
            />

            <CardContent sx={{ px: 2.1, py: 2 }}>
              <Skeleton
                variant="text"
                width="72%"
                height={34}
                sx={{ bgcolor: "rgba(148,163,184,0.1)" }}
              />
              <Skeleton
                variant="text"
                width="100%"
                height={22}
                sx={{ mt: 0.5, bgcolor: "rgba(148,163,184,0.1)" }}
              />
              <Skeleton
                variant="text"
                width="82%"
                height={22}
                sx={{ bgcolor: "rgba(148,163,184,0.1)" }}
              />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 1,
                  mt: 2.2,
                }}
              >
                <Skeleton
                  variant="rounded"
                  height={40}
                  sx={{ bgcolor: "rgba(148,163,184,0.1)" }}
                />
                <Skeleton
                  variant="rounded"
                  height={40}
                  sx={{ bgcolor: "rgba(148,163,184,0.1)" }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
});

const ProjectCard = memo(function ProjectCard({
  project,
  imageUrl,
  imageFailed,
  onImageError,
  onOpenDetails,
}) {
  const title = getProjectTitle(project);
  const description = getProjectDescription(project);
  const hasImage = Boolean(imageUrl) && !imageFailed;
  const hasLiveDemo = Boolean(project?.live_demo_link);
  const hasGithub = Boolean(project?.github_link);

  return (
    <Card
      sx={{
        position: "relative",
        width: "100%",
        minWidth: 0,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        color: "#ffffff",
        border: "1px solid rgba(148,163,184,0.2)",
        borderRadius: { xs: "17px", md: "19px" },
        background:
          "linear-gradient(150deg, rgba(9,15,29,0.97), rgba(3,8,18,0.99))",
        boxShadow: "0 20px 58px rgba(0,0,0,0.3)",
        transition:
          "transform 260ms ease, border-color 260ms ease, box-shadow 260ms ease",
        "&::after": {
          content: '\"\"',
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          borderRadius: "inherit",
          opacity: 0,
          background:
            "linear-gradient(145deg, rgba(37,99,235,0.1), transparent 44%, rgba(139,92,246,0.08))",
          transition: "opacity 260ms ease",
        },
        "&:hover": {
          transform: "translateY(-7px)",
          borderColor: "rgba(96,165,250,0.52)",
          boxShadow:
            "0 28px 72px rgba(0,0,0,0.45), 0 0 28px rgba(37,99,235,0.12)",
          "&::after": { opacity: 1 },
          "& .project-image": { transform: "scale(1.045)" },
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          aspectRatio: { xs: "16 / 8.7", sm: "16 / 9" },
          bgcolor: "#080d19",
        }}
      >
        {hasImage ? (
          <CardMedia
            className="project-image"
            component="img"
            image={imageUrl}
            alt={`${title} project preview`}
            loading="lazy"
            onError={onImageError}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 450ms ease",
              "@media (prefers-reduced-motion: reduce)": {
                transition: "none",
              },
            }}
          />
        ) : (
          <ImageFallback />
        )}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(2,6,18,0.04) 35%, rgba(2,6,18,0.58) 100%)",
            pointerEvents: "none",
          }}
        />

        <Chip
          label="Featured Project"
          size="small"
          sx={{
            position: "absolute",
            top: 11,
            left: 11,
            height: 25,
            color: "#dbeafe",
            border: "1px solid rgba(96,165,250,0.35)",
            backgroundColor: "rgba(5,11,25,0.74)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            fontSize: "0.65rem",
            fontWeight: 800,
            "& .MuiChip-label": { px: 1.1 },
          }}
        />
      </Box>

      <CardContent
        sx={{
          position: "relative",
          zIndex: 1,
          flexGrow: 1,
          px: { xs: 1.9, sm: 2.2 },
          pt: 1.9,
          pb: 0.9,
        }}
      >
        <Typography
          component="h3"
          sx={{
            color: "#ffffff",
            fontSize: { xs: "1.16rem", sm: "1.28rem", lg: "1.36rem" },
            fontWeight: 850,
            lineHeight: 1.25,
            letterSpacing: "-0.025em",
            display: "-webkit-box",
            overflow: "hidden",
            overflowWrap: "anywhere",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 1,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            mt: 0.75,
            minHeight: "3.15em",
            color: "rgba(226,232,240,0.7)",
            fontSize: { xs: "0.82rem", sm: "0.86rem" },
            lineHeight: 1.58,
            display: "-webkit-box",
            overflow: "hidden",
            overflowWrap: "anywhere",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
          }}
        >
          {description}
        </Typography>
      </CardContent>

      <CardActions
        sx={{
          position: "relative",
          zIndex: 1,
          px: { xs: 1.9, sm: 2.2 },
          pt: 0.7,
          pb: 1.8,
        }}
      >
        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            pt: 1.35,
            borderTop: "1px solid rgba(148,163,184,0.16)",
            display: "flex",
            alignItems: "stretch",
            gap: 1,
          }}
        >
          {/* Responsive button spacing: stacked on mobile, side-by-side from sm. */}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: hasLiveDemo
                  ? "repeat(2, minmax(0, 1fr))"
                  : "minmax(0, 1fr)",
              },
              gap: 1,
            }}
          >
            <Button
              variant="contained"
              size="small"
              startIcon={<ReadMoreRounded />}
              onClick={onOpenDetails}
              aria-label={`Read more about ${title}`}
              sx={{
                ...CARD_BUTTON_STYLES,
                color: "#ffffff",
                background: "linear-gradient(135deg, #2563eb, #4f46e5)",
                boxShadow: "0 9px 22px rgba(37,99,235,0.24)",
                "&:hover": {
                  ...CARD_BUTTON_STYLES["&:hover"],
                  background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                  boxShadow: "0 12px 26px rgba(37,99,235,0.32)",
                },
              }}
            >
              Details
            </Button>

            {hasLiveDemo && (
              <Button
                component="a"
                href={project.live_demo_link}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="small"
                endIcon={<OpenInNewRounded />}
                aria-label={`Open live demo for ${title}`}
                sx={{
                  ...CARD_BUTTON_STYLES,
                  color: "#75b6ff",
                  borderColor: "rgba(59,130,246,0.58)",
                  backgroundColor: "rgba(37,99,235,0.02)",
                  "&:hover": {
                    ...CARD_BUTTON_STYLES["&:hover"],
                    borderColor: "#60a5fa",
                    backgroundColor: "rgba(37,99,235,0.12)",
                    boxShadow: "0 10px 24px rgba(37,99,235,0.14)",
                  },
                }}
              >
                Live Demo
              </Button>
            )}
          </Box>

          {hasGithub && (
            <IconButton
              component="a"
              href={project.github_link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open GitHub repository for ${title}`}
              sx={{
                flex: "0 0 auto",
                width: 40,
                minWidth: 40,
                minHeight: 40,
                alignSelf: "stretch",
                color: "rgba(255,255,255,0.86)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "11px",
                backgroundColor: "rgba(255,255,255,0.04)",
                transition:
                  "transform 180ms ease, color 180ms ease, border-color 180ms ease, background-color 180ms ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  color: "#ffffff",
                  borderColor: "rgba(96,165,250,0.5)",
                  backgroundColor: "rgba(37,99,235,0.13)",
                },
                "&:active": {
                  transform: "translateY(0) scale(0.97)",
                },
                "&:focus-visible": {
                  outline: "3px solid rgba(96,165,250,0.5)",
                  outlineOffset: 2,
                },
              }}
            >
              <GitHub sx={{ fontSize: 19 }} />
            </IconButton>
          )}
        </Box>
      </CardActions>
    </Card>
  );
});

const Projects = () => {
  const scrollAnchorRef = useRef(null);
  const pendingPaginationScrollRef = useRef(false);

  const [projects, setProjects] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [failedImages, setFailedImages] = useState(() => new Set());

  const getImageUrl = useCallback((imagePath) => {
    if (!imagePath || typeof imagePath !== "string") return "";

    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    return `${API_ORIGIN}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
  }, []);

  const getProjectKey = useCallback(
    (project, fallbackIndex = 0) =>
      project?.id ?? project?.slug ?? `${page}-${fallbackIndex}`,
    [page],
  );

  const fetchProjects = useCallback(async (pageNumber, signal) => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API_URL, {
        params: { page: pageNumber },
        signal,
        timeout: 15000,
        headers: {
          Accept: "application/json",
        },
      });

      const data = response.data ?? {};
      const projectRecords = Array.isArray(data)
        ? data
        : Array.isArray(data.results)
          ? data.results
          : Array.isArray(data.projects)
            ? data.projects
            : [];

      const rawTotalProjects = Number(
        data.count ?? data.total_projects ?? projectRecords.length,
      );

      const countIsValid = Number.isFinite(rawTotalProjects);
      const calculatedPages =
        Number(data.total_pages) ||
        Math.ceil(
          (countIsValid ? rawTotalProjects : projectRecords.length) /
            PROJECTS_PER_PAGE,
        );
      const normalizedTotalPages = Math.max(calculatedPages || 1, 1);

      setProjects(projectRecords);
      setTotalPages(normalizedTotalPages);
      setFailedImages(new Set());
    } catch (requestError) {
      if (
        signal.aborted ||
        axios.isCancel(requestError) ||
        requestError?.code === "ERR_CANCELED"
      ) {
        return;
      }

      const responseMessage =
        requestError?.response?.data?.detail ||
        requestError?.response?.data?.message ||
        requestError?.response?.data?.error;

      setProjects([]);
      setError(
        typeof responseMessage === "string"
          ? responseMessage
          : requestError?.code === "ECONNABORTED"
            ? "The projects request timed out. Please try again."
            : "Projects could not be loaded. Please check that the Django server is running and try again.",
      );
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchProjects(page, controller.signal);

    return () => controller.abort();
  }, [page, retryCount, fetchProjects]);

  const getNavbarScrollOffset = useCallback(() => {
    const isMobile = window.innerWidth < 600;
    const fallbackHeaderHeight = isMobile
      ? MOBILE_HEADER_FALLBACK
      : DESKTOP_HEADER_FALLBACK;
    const safetyGap = isMobile ? MOBILE_NAVBAR_GAP : DESKTOP_NAVBAR_GAP;

    // NAVBAR OVERLAP FIX:
    // Detect the actual fixed/sticky top navbar where possible instead of
    // assuming one hard-coded height. The extra safety gap keeps the heading
    // visually separated from the navbar after a pagination change.
    const possibleHeaders = document.querySelectorAll(
      "header, [role='banner'], .MuiAppBar-root, nav",
    );

    let detectedHeaderBottom = 0;

    possibleHeaders.forEach((element) => {
      const styles = window.getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      const isTopHeader =
        (styles.position === "fixed" || styles.position === "sticky") &&
        rect.top <= 1 &&
        rect.bottom > 0;

      if (isTopHeader) {
        detectedHeaderBottom = Math.max(detectedHeaderBottom, rect.bottom);
      }
    });

    const headerHeight =
      detectedHeaderBottom > 0 ? detectedHeaderBottom : fallbackHeaderHeight;

    return Math.ceil(headerHeight + safetyGap);
  }, []);

  const scrollToProjectsStart = useCallback(() => {
    const target = scrollAnchorRef.current;
    if (!target) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const navbarOffset = getNavbarScrollOffset();
    const absoluteTop =
      target.getBoundingClientRect().top + window.scrollY - navbarOffset;

    // PAGINATION SPACING + NAVBAR OVERLAP FIX:
    // Scroll only after the requested page has rendered, use one absolute
    // document position, and reserve navbar height plus a visible top gap.
    // This prevents accumulated whitespace and stops the My Projects heading
    // from touching or hiding behind the fixed navbar.
    window.scrollTo({
      top: Math.max(absoluteTop, 0),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [getNavbarScrollOffset]);

  useEffect(() => {
    if (loading || !pendingPaginationScrollRef.current) return undefined;

    const animationFrameId = window.requestAnimationFrame(() => {
      scrollToProjectsStart();
      pendingPaginationScrollRef.current = false;
    });

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [loading, page, projects.length, error, scrollToProjectsStart]);

  const handleImageError = useCallback((projectKey) => {
    setFailedImages((currentFailedImages) => {
      if (currentFailedImages.has(projectKey)) return currentFailedImages;

      const nextFailedImages = new Set(currentFailedImages);
      nextFailedImages.add(projectKey);
      return nextFailedImages;
    });
  }, []);

  const handlePageChange = useCallback(
    (_, selectedPage) => {
      if (selectedPage === page || loading) return;

      pendingPaginationScrollRef.current = true;
      setPage(selectedPage);
    },
    [loading, page],
  );

  const handleRetry = useCallback(() => {
    setRetryCount((currentCount) => currentCount + 1);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
      <Box
        component="section"
        sx={{
          position: "relative",
          width: "100%",
          minWidth: 0,
          minHeight: { md: "calc(100vh - 72px)" },
          display: "flex",
          // PAGINATION SPACING FIX:
          // flex-start prevents short pages from being vertically centered,
          // which previously looked like growing whitespace above the content.
          alignItems: "flex-start",
          py: { xs: 5, sm: 6, md: 5.5, lg: 6 },
          overflowX: "clip",
          overflowY: "visible",
          background:
            "radial-gradient(circle at 50% 115%, rgba(124,58,237,0.23), transparent 34%), radial-gradient(circle at 8% 15%, rgba(37,99,235,0.15), transparent 25%), linear-gradient(180deg, #020611 0%, #02050d 100%)",
          "&::before": {
            content: '\"\"',
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: 0.48,
            backgroundImage: `
              radial-gradient(circle, rgba(96,165,250,0.9) 0 1px, transparent 1.4px),
              radial-gradient(circle, rgba(129,140,248,0.78) 0 1px, transparent 1.4px),
              radial-gradient(circle, rgba(196,181,253,0.58) 0 1px, transparent 1.4px)
            `,
            backgroundSize: "150px 150px, 225px 225px, 300px 300px",
            backgroundPosition: "15px 22px, 100px 44px, 165px 10px",
            maskImage: "linear-gradient(to bottom, black 0%, transparent 48%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 48%)",
          },
          "&::after": {
            content: '\"\"',
            position: "absolute",
            width: 420,
            height: 420,
            right: -220,
            top: "18%",
            borderRadius: "50%",
            background: "rgba(37,99,235,0.08)",
            filter: "blur(80px)",
            pointerEvents: "none",
          },
        }}
      >
        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 1,
            minWidth: 0,
            px: { xs: 1.8, sm: 3, md: 4 },
          }}
        >
          <Box
            ref={scrollAnchorRef}
            sx={{
              // Native-anchor fallback: navbar height plus visual breathing room.
              scrollMarginTop: { xs: "104px", sm: "116px", md: "124px" },
            }}
          >
            <Stack
              alignItems="center"
              textAlign="center"
              sx={{ mb: { xs: 3.5, sm: 4, md: 4.2 } }}
            >
              <Typography
                component="h2"
                sx={{
                  width: "100%",
                  textAlign: "center",
                  color: "#ffffff",
                  fontSize: {
                    xs: "clamp(2rem, 10vw, 2.55rem)",
                    sm: "3rem",
                    md: "3.35rem",
                    lg: "3.65rem",
                  },
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                  lineHeight: 1.08,
                  textShadow: "0 10px 32px rgba(0,0,0,0.5)",
                }}
              >
                My{" "}
                <Box
                  component="span"
                  sx={{
                    position: "relative",
                    display: "inline-block",
                    pb: { xs: 1.1, sm: 1.25 },
                    color: "transparent",
                    background:
                      "linear-gradient(90deg, #60a5fa 0%, #3b82f6 45%, #8b5cf6 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    "&::after": {
                      content: '\"\"',
                      position: "absolute",
                      left: "50%",
                      bottom: 0,
                      width: "72%",
                      height: { xs: 4, sm: 5 },
                      borderRadius: 99,
                      transform: "translateX(-50%)",
                      background:
                        "linear-gradient(90deg, #2563eb, #8b5cf6, #d8b4fe)",
                      boxShadow: "0 0 24px rgba(99,102,241,0.65)",
                    },
                  }}
                >
                  Projects
                </Box>
              </Typography>
            </Stack>

            {!loading && error && (
              <Box sx={{ maxWidth: 850, mx: "auto" }}>
                <Alert
                  severity="error"
                  variant="outlined"
                  action={
                    <Button
                      color="inherit"
                      size="small"
                      startIcon={<RefreshRounded />}
                      onClick={handleRetry}
                      sx={{
                        textTransform: "none",
                        fontWeight: 800,
                        "&:focus-visible": {
                          outline: "3px solid rgba(248,113,113,0.45)",
                          outlineOffset: 2,
                        },
                      }}
                    >
                      Try Again
                    </Button>
                  }
                  sx={{
                    alignItems: "center",
                    color: "rgba(255,255,255,0.9)",
                    borderColor: "rgba(248,113,113,0.4)",
                    borderRadius: "14px",
                    backgroundColor: "rgba(127,29,29,0.14)",
                    "& .MuiAlert-icon": { color: "#f87171" },
                  }}
                >
                  {error}
                </Alert>
              </Box>
            )}

            {loading && <ProjectsSkeleton />}

            {!loading && !error && projects.length === 0 && (
              <Stack
                alignItems="center"
                textAlign="center"
                spacing={1.2}
                sx={{
                  maxWidth: 560,
                  mx: "auto",
                  px: 3,
                  py: { xs: 5, md: 6 },
                  border: "1px solid rgba(148,163,184,0.18)",
                  borderRadius: "20px",
                  background:
                    "linear-gradient(145deg, rgba(12,18,35,0.9), rgba(4,9,21,0.95))",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
                }}
              >
                <FolderOffOutlined sx={{ fontSize: 56, color: "#60a5fa" }} />
                <Typography component="h3" variant="h5" sx={{ fontWeight: 800 }}>
                  No projects available
                </Typography>
                <Typography
                  sx={{
                    color: "rgba(226,232,240,0.65)",
                    fontSize: "0.92rem",
                    lineHeight: 1.65,
                  }}
                >
                  Projects will appear here after they are added through the
                  Django admin panel.
                </Typography>
              </Stack>
            )}

            {!loading && !error && projects.length > 0 && (
              <>
                <Grid
                  container
                  spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                  alignItems="stretch"
                >
                  {projects.map((project, index) => {
                    const projectKey = getProjectKey(project, index);

                    return (
                      <Grid
                        key={projectKey}
                        size={{ xs: 12, sm: 6, md: 4 }}
                        sx={{ display: "flex", minWidth: 0 }}
                      >
                        <ProjectCard
                          project={project}
                          imageUrl={getImageUrl(project?.project_image)}
                          imageFailed={failedImages.has(projectKey)}
                          onImageError={() => handleImageError(projectKey)}
                          onOpenDetails={() => setSelectedProject(project)}
                        />
                      </Grid>
                    );
                  })}
                </Grid>

                {totalPages > 1 && (
                  <Box
                    component="nav"
                    aria-label="Projects pages"
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      mt: { xs: 3.5, sm: 4 },
                      width: "100%",
                      maxWidth: "100%",
                      overflowX: "auto",
                      overflowY: "hidden",
                      px: 1,
                      py: 0.75,
                      scrollbarWidth: "none",
                      "&::-webkit-scrollbar": { display: "none" },
                    }}
                  >
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={handlePageChange}
                      disabled={loading}
                      shape="rounded"
                      size="medium"
                      siblingCount={1}
                      boundaryCount={1}
                      aria-label="Projects pagination"
                      sx={{
                        flex: "0 0 auto",
                        "& .MuiPagination-ul": {
                          flexWrap: "nowrap",
                          gap: { xs: 0.2, sm: 0.45 },
                        },
                        "& .MuiPaginationItem-root": {
                          minWidth: { xs: 34, sm: 38 },
                          height: { xs: 36, sm: 40 },
                          m: 0,
                          color: "rgba(255,255,255,0.82)",
                          border: "1px solid rgba(148,163,184,0.28)",
                          borderRadius: "10px",
                          fontSize: { xs: "0.8rem", sm: "0.88rem" },
                          fontWeight: 800,
                          backgroundColor: "rgba(5,10,21,0.76)",
                          transition:
                            "transform 180ms ease, border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease",
                          "&:hover": {
                            transform: "translateY(-2px)",
                            borderColor: "rgba(96,165,250,0.7)",
                            backgroundColor: "rgba(37,99,235,0.14)",
                          },
                          "&:active": {
                            transform: "translateY(0) scale(0.96)",
                          },
                          "&:focus-visible": {
                            outline: "3px solid rgba(96,165,250,0.5)",
                            outlineOffset: 2,
                          },
                          "&.Mui-selected": {
                            color: "#ffffff",
                            borderColor: "#60a5fa",
                            background:
                              "linear-gradient(135deg, #2563eb, #4f46e5)",
                            boxShadow: "0 10px 25px rgba(37,99,235,0.3)",
                            "&:hover": {
                              background:
                                "linear-gradient(135deg, #3b82f6, #6366f1)",
                            },
                          },
                          "&.Mui-disabled": {
                            color: "rgba(148,163,184,0.35)",
                            borderColor: "rgba(148,163,184,0.12)",
                            opacity: 1,
                          },
                        },
                      }}
                    />
                  </Box>
                )}
              </>
            )}
          </Box>
        </Container>
      </Box>

      <Modal
        open={Boolean(selectedProject)}
        onClose={handleCloseModal}
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-description"
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: "rgba(1,4,12,0.86)",
              backdropFilter: "blur(9px)",
              WebkitBackdropFilter: "blur(9px)",
            },
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: {
              xs: "calc(100% - 22px)",
              sm: "min(90%, 700px)",
              md: "min(84%, 790px)",
            },
            maxHeight: { xs: "91dvh", sm: "88vh" },
            overflowY: "auto",
            overflowX: "hidden",
            color: "#ffffff",
            border: "1px solid rgba(96,165,250,0.3)",
            borderRadius: { xs: "16px", sm: "21px" },
            background:
              "linear-gradient(150deg, rgba(11,17,34,0.99), rgba(3,8,20,0.99))",
            boxShadow:
              "0 35px 100px rgba(0,0,0,0.68), 0 0 50px rgba(37,99,235,0.12)",
            outline: "none",
            overscrollBehavior: "contain",
          }}
        >
          {selectedProject && (() => {
            const selectedKey =
              selectedProject.id ?? selectedProject.slug ?? "selected-project";
            const selectedTitle = getProjectTitle(selectedProject);
            const selectedImageUrl = getImageUrl(
              selectedProject.project_image,
            );
            const selectedImageFailed = failedImages.has(selectedKey);

            return (
              <>
                <IconButton
                  onClick={handleCloseModal}
                  aria-label="Close project details"
                  sx={{
                    position: "absolute",
                    top: { xs: 9, sm: 12 },
                    right: { xs: 9, sm: 12 },
                    zIndex: 3,
                    color: "#ffffff",
                    border: "1px solid rgba(255,255,255,0.18)",
                    backgroundColor: "rgba(3,8,20,0.8)",
                    backdropFilter: "blur(10px)",
                    transition:
                      "transform 180ms ease, background-color 180ms ease",
                    "&:hover": {
                      transform: "rotate(4deg)",
                      backgroundColor: "rgba(37,99,235,0.8)",
                    },
                    "&:focus-visible": {
                      outline: "3px solid rgba(96,165,250,0.5)",
                      outlineOffset: 2,
                    },
                  }}
                >
                  <CloseRounded />
                </IconButton>

                <Box
                  sx={{
                    width: "100%",
                    aspectRatio: { xs: "16 / 9", sm: "16 / 7.5" },
                    overflow: "hidden",
                    backgroundColor: "#080d19",
                  }}
                >
                  {selectedImageUrl && !selectedImageFailed ? (
                    <CardMedia
                      component="img"
                      image={selectedImageUrl}
                      alt={`${selectedTitle} project preview`}
                      onError={() => handleImageError(selectedKey)}
                      sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <ImageFallback minHeight={220} />
                  )}
                </Box>

                <Box
                  sx={{
                    px: { xs: 2, sm: 3.2 },
                    pt: { xs: 2.1, sm: 2.7 },
                    pb: { xs: 2.4, sm: 3.2 },
                  }}
                >
                  <Typography
                    id="project-modal-title"
                    component="h3"
                    sx={{
                      pr: 4,
                      color: "#ffffff",
                      fontSize: { xs: "1.45rem", sm: "1.9rem" },
                      fontWeight: 850,
                      lineHeight: 1.25,
                      letterSpacing: "-0.03em",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {selectedTitle}
                  </Typography>

                  <Typography
                    id="project-modal-description"
                    sx={{
                      mt: 1.4,
                      color: "rgba(226,232,240,0.75)",
                      fontSize: { xs: "0.88rem", sm: "0.97rem" },
                      lineHeight: 1.75,
                      whiteSpace: "pre-line",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {selectedProject.details ||
                      getProjectDescription(selectedProject)}
                  </Typography>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.1}
                    sx={{ mt: 2.5 }}
                  >
                    {selectedProject.live_demo_link && (
                      <Button
                        component="a"
                        href={selectedProject.live_demo_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="contained"
                        endIcon={<OpenInNewRounded />}
                        fullWidth
                        sx={{
                          minHeight: 44,
                          borderRadius: "11px",
                          textTransform: "none",
                          fontWeight: 800,
                          background:
                            "linear-gradient(135deg, #2563eb, #4f46e5)",
                          boxShadow: "0 12px 28px rgba(37,99,235,0.3)",
                          transition:
                            "transform 180ms ease, box-shadow 180ms ease",
                          "&:hover": {
                            transform: "translateY(-2px)",
                            background:
                              "linear-gradient(135deg, #3b82f6, #6366f1)",
                            boxShadow: "0 15px 32px rgba(37,99,235,0.38)",
                          },
                          "&:active": {
                            transform: "translateY(0) scale(0.99)",
                          },
                          "&:focus-visible": {
                            outline: "3px solid rgba(96,165,250,0.5)",
                            outlineOffset: 2,
                          },
                        }}
                      >
                        View Live Demo
                      </Button>
                    )}

                    {selectedProject.github_link && (
                      <Button
                        component="a"
                        href={selectedProject.github_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outlined"
                        startIcon={<GitHub />}
                        fullWidth
                        sx={{
                          minHeight: 44,
                          color: "#ffffff",
                          borderColor: "rgba(255,255,255,0.3)",
                          borderRadius: "11px",
                          textTransform: "none",
                          fontWeight: 800,
                          transition:
                            "transform 180ms ease, border-color 180ms ease, background-color 180ms ease",
                          "&:hover": {
                            transform: "translateY(-2px)",
                            borderColor: "#60a5fa",
                            backgroundColor: "rgba(37,99,235,0.12)",
                          },
                          "&:active": {
                            transform: "translateY(0) scale(0.99)",
                          },
                          "&:focus-visible": {
                            outline: "3px solid rgba(96,165,250,0.5)",
                            outlineOffset: 2,
                          },
                        }}
                      >
                        View GitHub
                      </Button>
                    )}
                  </Stack>
                </Box>
              </>
            );
          })()}
        </Box>
      </Modal>
    </>
  );
};

export default Projects;