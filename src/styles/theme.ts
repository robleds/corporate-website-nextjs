const theme = {
  fonts: {
    body: "Montserrat, sans-serif",
  },
  styles: {
    global: {
      "*": {
        scrollBehavior: "smooth",
      },
    },
  },
  breakpoints: {
    xs: "450px",
    sm: "600px",
    md: "900px",
    lg: "1200px",
    xl: "1650px",
    "2xl": "1980px",
  },
  colors: {
    primary: "#eec552",
    gray: "#4a4f54",
  },
  space: {
    smSpacingHorizontalToHeader: "20px",
    mdSpacingHorizontalToHeader: "50px",
    baseSpacingHorizontalToMainWrappers: "15px",
    smSpacingHorizontalToMainWrappers: "20px",
    mdSpacingHorizontalToMainWrappers: "50px",
    lgSpacingHorizontalToMainWrappers: "100px",
    xlSpacingHorizontalToMainWrappers: "187px",
    smNavbarHeight: "130px",
    baseNavbarHeight: "95px",
  },
  zIndices: {
    overlay: 1098,
    overModal: 1401, // 1 index a mais que modal
    behindModal: 1399, // 1 index a menos que modal
    hireNowHideableButton: 9, // 1 index a menos que docked (usado no footer)
  },
  components: {
    Alert: {
      variants: {
        error: {
          container: {
            color: "white",
            bg: "#961731",
          },
        },
        success: {
          container: {
            color: "white",
            bg: "#457a7c",
          },
        },
        warning: {
          container: {
            color: "white",
            bg: "#f8bf00",
          },
        },
        info: {
          container: {
            color: "white",
            bg: "#a8abd6",
          },
        },
      },
    },
  },
};

export default theme;
