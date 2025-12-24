import { Box, Flex, useTheme } from "@chakra-ui/react";

import FloatTitle from "./components/FloatTitle";

interface BackgroundProps {
  title: JSX.Element;
}

const Background = ({ title }: BackgroundProps) => {
  const { space } = useTheme();

  return (
    <Flex
      align="flex-end"
      h="100%"
      w="100%"
      pos={{ base: "relative", sm: "absolute" }}
      pt={{ base: `calc(${space.smNavbarHeight} + 150px)`, sm: "unset" }}
      pb="30px"
      paddingX={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Box
        w="100%"
        h="100%"
        bgImage="/assets/images/screenBackgrounds/flower-with-sun.jpeg"
        bgPos="center"
        bgRepeat="no-repeat"
        bgSize="cover"
        pos="absolute"
        left="0px"
        top="0px"
        transform={{ base: "rotateY(180deg)", sm: "unset" }}
      />

      <FloatTitle />

      <Box pos="relative" flex="1">
        {title}
      </Box>
    </Flex>
  );
};

export default Background;
