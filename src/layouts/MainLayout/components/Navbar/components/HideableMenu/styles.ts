import { motion } from "framer-motion";

import { chakra } from "@chakra-ui/react";

export const AnimatedDiv = chakra(motion.div, {
  baseStyle: {
    top: { base: "0px", sm: "100%" },
    right: "0px",
    width: "0px",
    zIndex: "behindModal",
    overflow: "hidden",
    position: "absolute",
    whiteSpace: "nowrap",
  },
});
