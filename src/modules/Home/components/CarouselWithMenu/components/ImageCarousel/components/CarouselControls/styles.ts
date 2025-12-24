import { chakra } from "@chakra-ui/react";

import Button from "components/Button";

export const ChangeToSpecificImageButton = chakra(Button, {
  baseStyle: {
    marginRight: "10px",
    padding: "unset",
    width: "16px",
    height: "16px",
    borderRadius: "full",
    border: "2px solid white",
    _active: {
      backgroundColor: "white",
    },
  },
});

// TODO: ACHAR COMO PASSAR PROPS PARA chakra factory E FAZER ArrowLeftButton E ArrowRightButton UM COMP SÓ
export const ArrowLeftButton = chakra(Button, {
  baseStyle: {
    color: "white",
    padding: "unset",
    borderTopRightRadius: "50px",
    borderBottomRightRadius: "50px",
    display: { base: "none", xs: "flex" },
    _hover: {
      color: "gray",
      borderColor: "primary",
      backgroundColor: "primary",
    },
  },
});

export const ArrowRightButton = chakra(Button, {
  baseStyle: {
    color: "white",
    padding: "unset",
    borderTopLeftRadius: "50px",
    borderBottomLeftRadius: "50px",
    display: { base: "none", xs: "flex" },
    _hover: {
      color: "gray",
      borderColor: "primary",
      backgroundColor: "primary",
    },
  },
});
