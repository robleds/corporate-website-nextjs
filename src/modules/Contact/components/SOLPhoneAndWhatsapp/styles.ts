import { chakra } from "@chakra-ui/react";

import InternalButton from "components/Button";

export const Button = chakra(InternalButton, {
  baseStyle: {
    border: { base: "2px solid gray", sm: "2px solid white" },
    borderRadius: "full",
    fontSize: { base: "13px", xs: "unset" },
  },
});
