import { chakra } from "@chakra-ui/react";

import InternalButton from "components/Button";

export const Button = chakra(InternalButton, {
  baseStyle: {
    w: { base: "150px", xs: "230px" },
    border: "1px",
    color: "white",
    borderRadius: "25px",
    textTransform: "uppercase",
    fontSize: { base: "13px", xs: "17px" },
  },
});
