import { chakra, Text } from "@chakra-ui/react";

export const VerticalText = chakra(Text, {
  baseStyle: {
    color: "gray",
    writingMode: "tb",
    textTransform: "uppercase",
    transform: "rotate(180deg)",
    marginTop: { base: "24px", sm: "20px", md: "34px" },
    fontSize: { base: "10px", md: "13px", lg: "15px" },
    fontWeight: 700,
  },
});
