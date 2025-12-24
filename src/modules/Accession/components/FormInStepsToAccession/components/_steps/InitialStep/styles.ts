import { chakra } from "@chakra-ui/react";

import Image from "components/Image";
import InternalInput from "components/Input";

export const ImageButton = chakra(Image, {
  baseStyle: {
    w: { base: "50px", xs: "40px", md: "70px" },
    h: { base: "50px", xs: "40px", md: "70px" },
    objectFit: "contain",
  },
});

const INPUTS_BASE_STYLE = {
  color: "black",
  backgroundColor: "white",
  borderRadius: "10px",
  border: "unset",
};

export const Input = chakra(InternalInput, {
  baseStyle: INPUTS_BASE_STYLE,
});
