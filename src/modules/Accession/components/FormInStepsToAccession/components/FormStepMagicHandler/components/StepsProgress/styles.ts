import { Box, chakra, Text } from "@chakra-ui/react";

export const StepNumber = chakra(Text, {
  baseStyle: {
    w: "30px",
    h: "30px",
    textAlign: "center",
    lineHeight: "30px",
    border: "2px solid white",
    borderRadius: "full",
    fontWeight: 700,
    userSelect: "none",
  },
});

export const Line = chakra(Box, {
  baseStyle: {
    w: { base: "40px", sm: "70px" },
    h: "2px",
    bgColor: "white",
  },
});
