import { chakra } from "@chakra-ui/react";

import InternalButton from "components/Button";

export const Button = chakra(InternalButton, {
  baseStyle: {
    minW: { base: "100px", xs: "150px", sm: "230px" },
    minH: "50px",
    color: "gray",
    border: "1px",
    borderRadius: "30px",
    backgroundColor: "primary",
    textTransform: "uppercase",
    fontWeight: 700,
    fontSize: "16px",
  },
});
