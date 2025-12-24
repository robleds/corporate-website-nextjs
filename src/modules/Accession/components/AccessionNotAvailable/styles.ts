import { chakra } from "@chakra-ui/react";

import InternalButton from "components/Button";

export const Button = chakra(InternalButton, {
  baseStyle: {
    w: { base: "100%", sm: "400px" },
    bgColor: "primary",
    textTransform: "uppercase",
    color: "gray",
    borderRadius: "full",
    fontWeight: 700,
    fontSize: { base: "12px", xs: "14px", sm: "18px" },
  },
});
