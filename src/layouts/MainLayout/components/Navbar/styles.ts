import { chakra } from "@chakra-ui/react";

import InternalLink from "components/Link";

export const Link = chakra(InternalLink, {
  baseStyle: {
    color: "white",
    whiteSpace: "nowrap",
    textTransform: "uppercase",
    fontSize: { base: "12px", xs: "16px", sm: "14px" },
    fontWeight: 500,
  },
});
