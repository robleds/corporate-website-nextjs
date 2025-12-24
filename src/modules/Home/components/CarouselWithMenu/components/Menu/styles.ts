import { chakra } from "@chakra-ui/react";

import InternalButton from "components/Button";
import InternalLink from "components/Link";

export const Button = chakra(InternalButton, {
  baseStyle: {
    width: "full",
    color: "gray",
    borderRadius: "unset",
    textTransform: "uppercase",
    justifyContent: "space-between",
    fontWeight: 700,
    pointerEvents: "auto",
  },
});

export const Link = chakra(InternalLink, {
  baseStyle: {
    pointerEvents: "auto",
  },
});
