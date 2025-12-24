import Image from "next/image";

import { Box, Flex, ResponsiveValue } from "@chakra-ui/react";

interface YellowDottedLineDividerProps {
  display: ResponsiveValue<"none" | "flex">;
}

const YellowDottedLineDivider = ({ display }: YellowDottedLineDividerProps) => {
  return (
    <Flex width="100%" gap="20px" display={display}>
      <Box height="50px" width="50%" position="relative">
        <Image
          layout="fill"
          objectFit="contain"
          alt="linha pontilhada amarela"
          src="/assets/images/shapes/yellow-dotted-line.png"
        />
      </Box>

      <Box height="50px" width="50%" position="relative">
        <Image
          layout="fill"
          objectFit="contain"
          alt="linha pontilhada amarela"
          src="/assets/images/shapes/yellow-dotted-line.png"
        />
      </Box>
    </Flex>
  );
};

export default YellowDottedLineDivider;
