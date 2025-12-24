import { chakra, Textarea as ChakraTextArea } from "@chakra-ui/react";

import InternalInput from "components/Input";

const INPUTS_BASE_STYLE = {
  color: "black",
  backgroundColor: "white",
  borderRadius: "10px",
  border: "unset",
};

export const Input = chakra(InternalInput, {
  baseStyle: INPUTS_BASE_STYLE,
});

export const TextArea = chakra(ChakraTextArea, {
  baseStyle: {
    ...INPUTS_BASE_STYLE,
    _focus: {
      boxShadow: "unset",
    },
  },
});
