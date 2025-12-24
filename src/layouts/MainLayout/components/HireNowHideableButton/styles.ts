import { chakra } from "@chakra-ui/react";

import InternalButton from "components/Button";

export const Button = chakra(InternalButton, {
  baseStyle: {
    color: "white",
    width: "250px",
    borderRadius: "full",
    border: "2px solid white",
    backgroundColor: "#d68233",
    textTransform: "uppercase",
  },
});
