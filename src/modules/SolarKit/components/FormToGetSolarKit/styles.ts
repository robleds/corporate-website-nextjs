import { chakra } from "@chakra-ui/react";

import InternalInput from "components/Input";

export const Input = chakra(InternalInput, {
  baseStyle: {
    borderRadius: "30px",
    backgroundColor: "white",
    color: "black",
  },
});
