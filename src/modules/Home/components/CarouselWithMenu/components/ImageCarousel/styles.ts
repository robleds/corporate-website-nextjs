import { Box, chakra } from "@chakra-ui/react";

export const BoxImage = chakra(Box, {
  baseStyle: {
    height: "100%",
    minWidth: "100%",
    position: "relative",
    backgroundSize: "cover",
    scrollSnapAlign: "start",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
});

export const removeScrollbar = {
  "&::-webkit-scrollbar": {
    display: "none",
  },
  "&": {
    msOverflowStyle: "none",
    scrollbarWidth: "none",
  },
};
