import {
  memo,
  useCallback,
  useState,
} from "react";

import {
  AccessTimeRounded,
  AlternateEmailRounded,
  ArrowOutwardRounded,
  ChatBubbleOutlineRounded,
  EmailRounded,
  GitHub,
  LinkedIn,
  LocationOnRounded,
  PersonOutlineRounded,
  PhoneRounded,
  SendRounded,
  SubjectRounded,
} from "@mui/icons-material";

import {
  Box,
  Button,
  CircularProgress,
  Container,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { toast } from "react-toastify";

const CONTACT_EMAIL = "hashmih423@gmail.com";

const FORM_ENDPOINT =
  "https://formsubmit.co/ajax/hashmih423@gmail.com";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const CONTACT_DETAILS = [
  {
    id: "email",
    title: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: EmailRounded,
    color: "#a78bfa",
  },
  {
    id: "phone",
    title: "Phone",
    value: "+92 311 5591213",
    href: "tel:+923115591213",
    icon: PhoneRounded,
    color: "#8b7cff",
  },
  {
    id: "location",
    title: "Location",
    value: "Pakistan",
    icon: LocationOnRounded,
    color: "#60a5fa",
  },
  {
    id: "availability",
    title: "Availability",
    value: "Available for freelance projects",
    icon: AccessTimeRounded,
    color: "#34d399",
  },
];

const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/hassan-dev602",
    icon: GitHub,
    color: "#f8fafc",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href:
      "https://www.linkedin.com/in/muhammad-hassan-hashmi",
    icon: LinkedIn,
    color: "#60a5fa",
  },
];

const mainPanelStyles = {
  position: "relative",

  width: "100%",
  minWidth: 0,
  height: "100%",

  overflow: "hidden",

  color: "#ffffff",

  border:
    "1px solid rgba(151, 86, 245, 0.58)",

  borderRadius: {
    xs: "17px",
    sm: "20px",
  },

  background: `
    radial-gradient(
      circle at 15% 5%,
      rgba(101, 53, 199, 0.11),
      transparent 36%
    ),
    linear-gradient(
      145deg,
      rgba(9, 15, 34, 0.99) 0%,
      rgba(5, 10, 25, 0.99) 100%
    )
  `,

  boxShadow: `
    inset 0 0 42px rgba(89, 46, 174, 0.055),
    0 16px 42px rgba(0, 0, 0, 0.22)
  `,
};

const panelHeadingStyles = {
  m: 0,

  mb: {
    xs: 1.8,
    sm: 2,
    md: 2.1,
  },

  color: "#ffffff",

  fontWeight: 900,
  lineHeight: 1.15,
  textAlign: "center",
  letterSpacing: "-0.03em",

  fontSize: {
    xs: "1.28rem",
    sm: "1.42rem",
    md: "1.5rem",
  },

  textShadow:
    "0 2px 20px rgba(167, 139, 250, 0.22)",
};

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    minHeight: 49,

    color: "#f8fafc",
    caretColor: "#a78bfa",

    borderRadius: "12px",

    background:
      "linear-gradient(145deg, rgba(5, 10, 24, 0.92), rgba(3, 7, 18, 0.82))",

    transition:
      "border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease",

    "& fieldset": {
      borderColor:
        "rgba(151, 86, 245, 0.34)",
    },

    "&:hover": {
      background:
        "linear-gradient(145deg, rgba(8, 13, 30, 0.96), rgba(4, 8, 20, 0.9))",
    },

    "&:hover fieldset": {
      borderColor:
        "rgba(167, 139, 250, 0.72)",
    },

    "&.Mui-focused": {
      background:
        "linear-gradient(145deg, rgba(9, 14, 32, 0.98), rgba(5, 9, 22, 0.94))",

      boxShadow:
        "0 0 0 4px rgba(139, 92, 246, 0.1), 0 0 20px rgba(139, 92, 246, 0.08)",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#9b72ff",
      borderWidth: 1,
    },

    "&.Mui-error fieldset": {
      borderColor: "#fb7185",
    },

    "&.Mui-disabled": {
      backgroundColor:
        "rgba(255, 255, 255, 0.01)",
    },
  },

  "& .MuiInputBase-input": {
    py: 1.22,

    color: "#f8fafc",
    WebkitTextFillColor: "#f8fafc",

    fontWeight: 400,

    fontSize: {
      xs: "0.84rem",
      sm: "0.89rem",
    },

    "&::placeholder": {
      color: "#7f879b",
      WebkitTextFillColor: "#7f879b",
      opacity: 1,
    },
  },

  "& .MuiInputBase-inputMultiline": {
    py: 0,

    color: "#f8fafc",
    WebkitTextFillColor: "#f8fafc",

    lineHeight: 1.55,
  },

  "& .MuiInputAdornment-root": {
    color: "#71798f",
    transition: "color 0.22s ease",
  },

  "& .Mui-focused .MuiInputAdornment-root": {
    color: "#a78bfa",
  },

  "& .MuiFormHelperText-root": {
    mt: 0.4,
    ml: 0.25,

    color: "#fb7185",

    fontSize: "0.68rem",
    lineHeight: 1.3,
  },

  "& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus":
    {
      WebkitTextFillColor: "#f8fafc",
      caretColor: "#f8fafc",
      WebkitBoxShadow:
        "0 0 0 1000px #070c1b inset",
      transition:
        "background-color 9999s ease-in-out 0s",
    },

  "& textarea:-webkit-autofill, & textarea:-webkit-autofill:hover, & textarea:-webkit-autofill:focus":
    {
      WebkitTextFillColor: "#f8fafc",
      caretColor: "#f8fafc",
      WebkitBoxShadow:
        "0 0 0 1000px #070c1b inset",
      transition:
        "background-color 9999s ease-in-out 0s",
    },
};

const validateForm = (formData) => {
  const errors = {};

  const name = formData.name.trim();
  const email = formData.email.trim();
  const subject = formData.subject.trim();
  const message = formData.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2) {
    errors.name =
      "Name must contain at least 2 characters.";
  }

  if (!email) {
    errors.email =
      "Please enter your email address.";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email,
    )
  ) {
    errors.email =
      "Please enter a valid email address.";
  }

  if (!subject) {
    errors.subject =
      "Please enter a subject.";
  } else if (subject.length < 3) {
    errors.subject =
      "Subject must contain at least 3 characters.";
  }

  if (!message) {
    errors.message =
      "Please enter your message.";
  } else if (message.length < 10) {
    errors.message =
      "Message must contain at least 10 characters.";
  }

  return errors;
};

const submitContactForm = async (
  formData,
  signal,
) => {
  const submissionData = new FormData();

  submissionData.append(
    "name",
    formData.name.trim(),
  );

  submissionData.append(
    "email",
    formData.email.trim(),
  );

  submissionData.append(
    "subject",
    formData.subject.trim(),
  );

  submissionData.append(
    "message",
    formData.message.trim(),
  );

  submissionData.append(
    "_subject",
    `New Portfolio Message: ${formData.subject.trim()}`,
  );

  submissionData.append(
    "_replyto",
    formData.email.trim(),
  );

  submissionData.append(
    "_template",
    "table",
  );

  submissionData.append(
    "_url",
    window.location.href,
  );

  const response = await fetch(
    FORM_ENDPOINT,
    {
      method: "POST",

      headers: {
        Accept: "application/json",
      },

      body: submissionData,
      signal,
    },
  );

  const responseText =
    await response.text();

  let responseData = {};

  try {
    responseData = responseText
      ? JSON.parse(responseText)
      : {};
  } catch {
    responseData = {
      message: responseText,
    };
  }

  const submissionFailed =
    !response.ok ||
    responseData.success === false ||
    responseData.success === "false";

  if (submissionFailed) {
    throw new Error(
      responseData.message ||
        `Unable to send message. Server returned ${response.status}.`,
    );
  }

  return responseData;
};

const ContactCard = memo(
  ({
    id,
    title,
    value,
    href,
    icon: Icon,
    color,
  }) => {
    const isClickable = Boolean(href);
    const isEmail = id === "email";

    return (
      <Paper
        component={
          isClickable ? "a" : "div"
        }
        href={
          isClickable ? href : undefined
        }
        elevation={0}
        sx={{
          position: "relative",

          display: "flex",
          alignItems: "center",

          width: "100%",
          minWidth: 0,
          height: "100%",

          minHeight: {
            xs: 80,
            sm: 84,
            md: 86,
            lg: 88,
          },

          gap: {
            xs: 1.1,
            sm: 1.3,
          },

          px: {
            xs: 1.25,
            sm: 1.45,
            lg: 1.55,
          },

          py: {
            xs: 1,
            sm: 1.15,
          },

          overflow: "hidden",

          color: "inherit",
          textDecoration: "none",

          borderRadius: {
            xs: "13px",
            sm: "15px",
          },

          border:
            "1px solid rgba(151, 86, 245, 0.28)",

          background: `
            radial-gradient(
              circle at 100% 0%,
              ${color}12,
              transparent 45%
            ),
            linear-gradient(
              145deg,
              rgba(8, 14, 31, 0.96),
              rgba(4, 9, 22, 0.96)
            )
          `,

          boxShadow: `
            inset 0 0 24px rgba(93, 53, 178, 0.035),
            0 11px 28px rgba(0, 0, 0, 0.17)
          `,

          transition:
            "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",

          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",

            background:
              "linear-gradient(120deg, rgba(255,255,255,0.03), transparent 45%)",

            pointerEvents: "none",
          },

          "&::after": {
            content: '""',
            position: "absolute",

            top: -60,
            right: -45,

            width: 135,
            height: 135,

            borderRadius: "50%",

            background: `${color}15`,
            filter: "blur(28px)",

            pointerEvents: "none",
          },

          "&:hover": {
            transform: isClickable
              ? "translateY(-3px)"
              : "none",

            borderColor: `${color}8c`,

            boxShadow: isClickable
              ? `0 16px 38px ${color}1d`
              : "0 11px 28px rgba(0, 0, 0, 0.17)",
          },

          "@media (prefers-reduced-motion: reduce)": {
            transition: "none",

            "&:hover": {
              transform: "none",
            },
          },
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "relative",
            zIndex: 1,

            display: "grid",
            placeItems: "center",

            width: {
              xs: 43,
              sm: 47,
              lg: 49,
            },

            height: {
              xs: 43,
              sm: 47,
              lg: 49,
            },

            flexShrink: 0,

            color,

            border: `1px solid ${color}58`,

            borderRadius: {
              xs: "12px",
              sm: "13px",
            },

            background: `${color}19`,

            boxShadow: `
              inset 0 0 24px ${color}18,
              0 0 16px ${color}0d
            `,
          }}
        >
          <Icon
            sx={{
              fontSize: {
                xs: 22,
                sm: 24,
                lg: 25,
              },
            }}
          />
        </Box>

        <Box
          sx={{
            position: "relative",
            zIndex: 1,

            minWidth: 0,
            flex: 1,
          }}
        >
          <Typography
            component="h4"
            sx={{
              m: 0,
              mb: 0.2,

              color: "#ffffff",

              fontWeight: 700,
              lineHeight: 1.2,

              fontSize: {
                xs: "0.86rem",
                sm: "0.91rem",
                lg: "0.94rem",
              },
            }}
          >
            {title}
          </Typography>

          <Typography
            component="p"
            sx={{
              display: "block",
              width: "100%",

              m: 0,

              color: "#b7bbcc",
              lineHeight: 1.35,

              whiteSpace: isEmail
                ? "nowrap"
                : "normal",

              wordBreak: isEmail
                ? "normal"
                : "break-word",

              overflowWrap: isEmail
                ? "normal"
                : "anywhere",

              fontSize: isEmail
                ? {
                    xs:
                      "clamp(0.67rem, 3vw, 0.76rem)",
                    sm: "0.76rem",
                    md: "0.73rem",
                    lg: "0.79rem",
                    xl: "0.82rem",
                  }
                : {
                    xs: "0.72rem",
                    sm: "0.77rem",
                    lg: "0.8rem",
                  },
            }}
          >
            {value}
          </Typography>
        </Box>
      </Paper>
    );
  },
);

ContactCard.displayName =
  "ContactCard";

const FormField = memo(
  ({
    id,
    name,
    type = "text",
    label,
    placeholder,
    value,
    onChange,
    error,
    helperText,
    icon: Icon,
    disabled,
    autoComplete,
    multiline = false,
    minRows,
    maxRows,
    maxLength,
  }) => (
    <Box sx={{ minWidth: 0 }}>
      <Typography
        component="label"
        htmlFor={id}
        sx={{
          display: "block",

          mb: 0.45,

          color: error
            ? "#fb7185"
            : "#e3e5ef",

          fontWeight: 600,

          fontSize: {
            xs: "0.74rem",
            sm: "0.78rem",
          },
        }}
      >
        {label}

        <Box
          component="span"
          sx={{
            ml: 0.35,
            color: "#a78bfa",
          }}
        >
          *
        </Box>
      </Typography>

      <TextField
        id={id}
        fullWidth
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        error={Boolean(error)}
        helperText={helperText}
        disabled={disabled}
        autoComplete={autoComplete}
        multiline={multiline}
        minRows={minRows}
        maxRows={maxRows}
        InputProps={{
          startAdornment: (
            <InputAdornment
              position="start"
              sx={
                multiline
                  ? {
                      alignSelf:
                        "flex-start",

                      mt: "13px",
                    }
                  : undefined
              }
            >
              <Icon
                aria-hidden="true"
                sx={{
                  fontSize: 18,
                }}
              />
            </InputAdornment>
          ),
        }}
        inputProps={{
          maxLength,
          "aria-label": label,
        }}
        sx={inputStyles}
      />
    </Box>
  ),
);

FormField.displayName = "FormField";

function Contact() {
  const [formData, setFormData] =
    useState(INITIAL_FORM_DATA);

  const [errors, setErrors] =
    useState({});

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  const handleChange = useCallback(
    (event) => {
      const { name, value } =
        event.target;

      setFormData(
        (currentData) => ({
          ...currentData,
          [name]: value,
        }),
      );

      setErrors(
        (currentErrors) => {
          if (!currentErrors[name]) {
            return currentErrors;
          }

          return {
            ...currentErrors,
            [name]: "",
          };
        },
      );
    },
    [],
  );

  const handleSubmit = async (
    event,
  ) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const validationErrors =
      validateForm(formData);

    if (
      Object.keys(validationErrors)
        .length > 0
    ) {
      setErrors(validationErrors);

      toast.error(
        "Please complete the highlighted fields correctly.",
        {
          toastId:
            "contact-validation-error",
        },
      );

      return;
    }

    setIsSubmitting(true);

    toast.dismiss(
      "contact-submission",
    );

    const loadingToastId =
      toast.loading(
        "Sending your message...",
        {
          toastId:
            "contact-submission",
        },
      );

    const controller =
      new AbortController();

    const timeoutId =
      window.setTimeout(() => {
        controller.abort();
      }, 25000);

    try {
      await submitContactForm(
        formData,
        controller.signal,
      );

      const firstName =
        formData.name
          .trim()
          .split(" ")[0] ||
        "there";

      setFormData({
        ...INITIAL_FORM_DATA,
      });

      setErrors({});

      toast.update(
        loadingToastId,
        {
          render: `Thank you, ${firstName}! Your message has been sent successfully.`,

          type: "success",
          isLoading: false,

          autoClose: 6000,
          closeOnClick: true,
          closeButton: true,
        },
      );
    } catch (error) {
      console.error(
        "Contact form submission failed:",
        error,
      );

      const errorMessage =
        error.name === "AbortError"
          ? "The request took too long. Please check your internet connection and try again."
          : error.message ||
            "Your message could not be sent. Please try again.";

      toast.update(
        loadingToastId,
        {
          render: errorMessage,

          type: "error",
          isLoading: false,

          autoClose: 7000,
          closeOnClick: true,
          closeButton: true,
        },
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      component="section"
      aria-labelledby="contact-heading"
      sx={{
        position: "relative",
        isolation: "isolate",

        display: "flex",
        alignItems: "flex-start",

        width: "100%",
        maxWidth: "100%",
        minWidth: 0,

        minHeight: {
          xs: "auto",
          xl: "calc(100svh - 76px)",
        },

        overflowX: "clip",
        overflowY: "hidden",

        /*
         * Clearly increased gap between
         * navbar and main heading.
         */
        pt: {
          xs: 4,
          sm: 5,
          md: 6,
          lg: 7,
        },

        pb: {
          xs: 3.4,
          sm: 3.6,
          md: 3.8,
          lg: 3.2,
        },

        background: `
          radial-gradient(
            circle at 17% 54%,
            rgba(94, 48, 190, 0.11),
            transparent 32%
          ),
          radial-gradient(
            circle at 84% 18%,
            rgba(91, 50, 180, 0.08),
            transparent 30%
          ),
          linear-gradient(
            135deg,
            #020611 0%,
            #050916 50%,
            #020611 100%
          )
        `,

        "&::before": {
          content: '""',
          position: "absolute",

          top: -270,
          right: "2%",

          width: 560,
          height: 560,

          borderRadius: "50%",

          background:
            "rgba(109, 61, 255, 0.08)",

          filter: "blur(125px)",
          pointerEvents: "none",
        },

        "&::after": {
          content: '""',
          position: "absolute",

          bottom: -300,
          left: "2%",

          width: 580,
          height: 580,

          borderRadius: "50%",

          background:
            "rgba(91, 50, 180, 0.06)",

          filter: "blur(135px)",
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
      <Container
        maxWidth={false}
        sx={{
          position: "relative",
          zIndex: 1,

          width: "100%",
          maxWidth: "1640px",
          minWidth: 0,

          px: {
            xs: 1.5,
            sm: 2,
            md: 2.5,
            lg: 3,
          },
        }}
      >
        {/* Main heading */}

        <Box
          sx={{
            mb: {
              xs: 4.5,
              sm: 4.9,
              md: 5.3,
              lg: 5.7,
            },

            textAlign: "center",
          }}
        >
          <Typography
            component="p"
            sx={{
              display: "inline-block",

              mb: 0.7,
              px: 1.25,
              py: 0.45,

              color: "#d8ccff",

              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",

              fontSize: {
                xs: "0.7rem",
                sm: "0.76rem",
              },

              border: "1px solid rgba(167, 139, 250, 0.42)",
              borderRadius: "999px",

              background: "rgba(139, 92, 246, 0.1)",

              boxShadow: "0 0 20px rgba(139, 92, 246, 0.14)",
              textShadow: "0 0 14px rgba(197, 175, 255, 0.42)",
            }}
          >
            Get in touch
          </Typography>

          <Typography
            id="contact-heading"
            component="h2"
            sx={{
              m: 0,

              color: "#ffffff",

              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.045em",

              fontSize: {
                xs: "2rem",
                sm: "2.45rem",
                md: "2.8rem",
                lg: "3.05rem",
              },
            }}
          >
            Let&apos;s Build Something{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(135deg, #c5afff 0%, #7545f6 100%)",

                backgroundClip: "text",
                WebkitBackgroundClip:
                  "text",

                WebkitTextFillColor:
                  "transparent",
              }}
            >
              Great
            </Box>
          </Typography>
        </Box>

        {/* Main two panels */}

        <Box
          sx={{
            display: "grid",

            width: "100%",
            minWidth: 0,

            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md:
                "repeat(2, minmax(0, 1fr))",
            },

            gap: {
              xs: 2,
              md: 2.2,
              lg: 2.5,
            },

            alignItems: "stretch",
          }}
        >
          {/* Contact information panel */}

          <Paper
            component="aside"
            elevation={0}
            sx={{
              ...mainPanelStyles,

              p: {
                xs: 1.7,
                sm: 1.9,
                md: 2,
                lg: 2.2,
              },
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",

                left: 8,
                bottom: 5,

                width: 140,
                height: 90,

                opacity: 0.38,

                backgroundImage:
                  "radial-gradient(circle, rgba(144, 76, 255, 0.9) 1px, transparent 1.3px)",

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

                display: "flex",
                flexDirection: "column",

                width: "100%",
                height: "100%",
                minHeight: 0,
              }}
            >
              <Typography
                component="h3"
                sx={panelHeadingStyles}
              >
                Contact Information
              </Typography>

              <Box
                component="address"
                sx={{
                  display: "grid",

                  width: "100%",
                  minWidth: 0,

                  flex: {
                    xs: "initial",
                    md: 1,
                  },

                  gridTemplateColumns: {
                    xs:
                      "minmax(0, 1fr)",

                    sm:
                      "repeat(2, minmax(0, 1fr))",

                    md:
                      "minmax(0, 1fr)",

                    lg:
                      "repeat(2, minmax(0, 1fr))",
                  },

                  gridTemplateRows: {
                    xs:
                      "repeat(4, minmax(80px, auto))",

                    sm:
                      "repeat(2, minmax(84px, 1fr))",

                    md:
                      "repeat(4, minmax(86px, 1fr))",

                    lg:
                      "repeat(2, minmax(88px, 1fr))",
                  },

                  gridAutoRows: "1fr",

                  gap: {
                    xs: 1.4,
                    sm: 1.5,
                    md: 1.5,
                    lg: 1.5,
                  },

                  alignContent: "center",
                  alignItems: "stretch",

                  my: "auto",

                  fontStyle: "normal",
                }}
              >
                {CONTACT_DETAILS.map(
                  (item) => (
                    <ContactCard
                      key={item.id}
                      {...item}
                    />
                  ),
                )}
              </Box>

              <Box
                sx={{
                  display: "grid",

                  gridTemplateColumns:
                    "repeat(2, minmax(0, 1fr))",

                  gap: 1.5,

                  mt: {
                    xs: 1.5,
                    sm: 1.7,
                    md: 1.8,
                  },
                }}
              >
                {SOCIAL_LINKS.map(
                  ({
                    id,
                    label,
                    href,
                    icon: Icon,
                    color,
                  }) => (
                    <Button
                      key={id}
                      component="a"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${label} profile`}
                      startIcon={
                        <Icon
                          aria-hidden="true"
                          sx={{
                            color,

                            fontSize:
                              "22px !important",
                          }}
                        />
                      }
                      endIcon={
                        <ArrowOutwardRounded
                          aria-hidden="true"
                          sx={{
                            fontSize:
                              "16px !important",
                          }}
                        />
                      }
                      sx={{
                        minWidth: 0,

                        minHeight: {
                          xs: 48,
                          sm: 51,
                        },

                        justifyContent:
                          "flex-start",

                        px: {
                          xs: 1.1,
                          sm: 1.35,
                        },

                        color: "#ffffff",

                        border:
                          "1px solid rgba(151, 86, 245, 0.3)",

                        borderRadius: "12px",

                        background: `
                          linear-gradient(
                            145deg,
                            rgba(8, 14, 31, 0.96),
                            rgba(4, 9, 22, 0.96)
                          )
                        `,

                        boxShadow:
                          "0 10px 26px rgba(0, 0, 0, 0.17)",

                        fontWeight: 700,

                        fontSize: {
                          xs: "0.75rem",
                          sm: "0.82rem",
                        },

                        textTransform: "none",

                        transition:
                          "transform 0.25s ease, border-color 0.25s ease, background 0.25s ease",

                        "& .MuiButton-startIcon": {
                          mr: {
                            xs: 0.65,
                            sm: 0.8,
                          },
                        },

                        "& .MuiButton-endIcon": {
                          ml: "auto",
                          color: "#7d8396",
                        },

                        "&:hover": {
                          borderColor:
                            "rgba(155, 114, 255, 0.78)",

                          background:
                            "rgba(139, 92, 246, 0.13)",

                          transform:
                            "translateY(-2px)",
                        },
                      }}
                    >
                      {label}
                    </Button>
                  ),
                )}
              </Box>
            </Box>
          </Paper>

          {/* Contact form panel */}

          <Paper
            component="form"
            noValidate
            onSubmit={handleSubmit}
            elevation={0}
            sx={{
              ...mainPanelStyles,

              p: {
                xs: 1.7,
                sm: 1.9,
                md: 2,
                lg: 2.2,
              },

              background: `
                radial-gradient(
                  circle at 100% 0%,
                  rgba(105, 57, 194, 0.13),
                  transparent 36%
                ),
                linear-gradient(
                  145deg,
                  rgba(9, 15, 34, 0.99),
                  rgba(5, 10, 25, 0.99)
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
                  xs: 100,
                  sm: 125,
                },

                height: {
                  xs: 70,
                  sm: 90,
                },

                opacity: 0.36,

                backgroundImage:
                  "radial-gradient(circle, rgba(144, 76, 255, 0.9) 1px, transparent 1.3px)",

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
              }}
            >
              <Typography
                component="h3"
                sx={panelHeadingStyles}
              >
                Start a Conversation
              </Typography>

              <Box
                sx={{
                  display: "grid",

                  gridTemplateColumns: {
                    xs:
                      "minmax(0, 1fr)",

                    sm:
                      "repeat(2, minmax(0, 1fr))",
                  },

                  gap: {
                    xs: 1.05,
                    sm: 1.15,
                  },
                }}
              >
                <FormField
                  id="contact-name"
                  name="name"
                  label="Your Name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  helperText={errors.name}
                  icon={
                    PersonOutlineRounded
                  }
                  disabled={isSubmitting}
                  autoComplete="name"
                  maxLength={80}
                />

                <FormField
                  id="contact-email"
                  name="email"
                  type="email"
                  label="Email Address"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  helperText={errors.email}
                  icon={
                    AlternateEmailRounded
                  }
                  disabled={isSubmitting}
                  autoComplete="email"
                  maxLength={120}
                />

                <Box
                  sx={{
                    gridColumn: {
                      xs: "auto",
                      sm: "1 / -1",
                    },
                  }}
                >
                  <FormField
                    id="contact-subject"
                    name="subject"
                    label="Subject"
                    placeholder="What would you like to discuss?"
                    value={
                      formData.subject
                    }
                    onChange={
                      handleChange
                    }
                    error={
                      errors.subject
                    }
                    helperText={
                      errors.subject
                    }
                    icon={SubjectRounded}
                    disabled={
                      isSubmitting
                    }
                    maxLength={150}
                  />
                </Box>

                <Box
                  sx={{
                    gridColumn: {
                      xs: "auto",
                      sm: "1 / -1",
                    },
                  }}
                >
                  <FormField
                    id="contact-message"
                    name="message"
                    label="Your Message"
                    placeholder="Tell me about your project, idea or requirements..."
                    value={
                      formData.message
                    }
                    onChange={
                      handleChange
                    }
                    error={
                      errors.message
                    }
                    helperText={
                      errors.message
                    }
                    icon={
                      ChatBubbleOutlineRounded
                    }
                    disabled={
                      isSubmitting
                    }
                    multiline
                    minRows={3}
                    maxRows={5}
                    maxLength={2000}
                  />

                  <Typography
                    component="p"
                    sx={{
                      mt: 0.35,
                      mr: 0.2,
                      mb: 0,

                      color:
                        formData.message
                          .length >= 1900
                          ? "#fbbf24"
                          : "#70778b",

                      textAlign: "right",
                      fontSize: "0.66rem",
                    }}
                  >
                    {
                      formData.message
                        .length
                    }
                    /2000
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  disabled={isSubmitting}
                  startIcon={
                    isSubmitting ? (
                      <CircularProgress
                        aria-hidden="true"
                        size={17}
                        thickness={5}
                        color="inherit"
                      />
                    ) : (
                      <SendRounded aria-hidden="true" />
                    )
                  }
                  sx={{
                    gridColumn: {
                      xs: "auto",
                      sm: "1 / -1",
                    },

                    minHeight: {
                      xs: 48,
                      sm: 51,
                    },

                    mt: 0,

                    color: "#ffffff",

                    border:
                      "1px solid rgba(183, 138, 255, 0.24)",

                    borderRadius: "12px",

                    background:
                      "linear-gradient(105deg, #7d48ff 0%, #6931e7 55%, #4b20ae 100%)",

                    boxShadow:
                      "0 12px 30px rgba(106, 52, 255, 0.32)",

                    fontWeight: 700,

                    fontSize: {
                      xs: "0.83rem",
                      sm: "0.89rem",
                    },

                    textTransform: "none",

                    transition:
                      "transform 0.25s ease, box-shadow 0.25s ease",

                    "&:hover": {
                      background:
                        "linear-gradient(105deg, #8954ff 0%, #7942f5 55%, #5929c8 100%)",

                      boxShadow:
                        "0 16px 38px rgba(106, 52, 255, 0.44)",

                      transform:
                        "translateY(-2px)",
                    },

                    "&:active": {
                      transform:
                        "translateY(0)",
                    },

                    "&.Mui-disabled": {
                      color:
                        "rgba(255, 255, 255, 0.7)",

                      background:
                        "linear-gradient(105deg, #51308e, #3d226b)",
                    },
                  }}
                >
                  {isSubmitting
                    ? "Sending Message..."
                    : "Send Message"}
                </Button>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}

export default Contact;