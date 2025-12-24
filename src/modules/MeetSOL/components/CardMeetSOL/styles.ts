import { chakra, Text as ChakraText } from "@chakra-ui/react";

export const Text = chakra(ChakraText, {
  baseStyle: {
    fontSize: { base: "18px", md: "20px", "2xl": "24px" },
  },
});
