import { chakra } from "@chakra-ui/react";

import InternalButton from "components/Button";

export const Button = chakra(InternalButton, {
  baseStyle: {
    borderRadius: "full",
    bgColor: "primary",
    fontWeight: 700,
  },
});
