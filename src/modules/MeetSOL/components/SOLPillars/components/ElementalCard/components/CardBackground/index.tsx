import { Flex } from "@chakra-ui/react";

import Image, { ImageProps } from "components/Image";

import { ElementalsTypes } from "../..";

interface CardBackgroundProps {
  type: ElementalsTypes;
}

const BACKGROUNDS_SRC: Record<ElementalsTypes, string> = {
  AIR: "/assets/gifs/cardsBackgrounds/air.gif",
  EARTH: "/assets/gifs/cardsBackgrounds/earth.gif",
  FIRE: "/assets/gifs/cardsBackgrounds/fire.gif",
  WATER: "/assets/gifs/cardsBackgrounds/water.gif",
};

const ELEMENTALS_IMAGE_PROPS: Record<
  ElementalsTypes,
  Pick<ImageProps, "src" | "h" | "w">
> = {
  AIR: {
    src: "/assets/images/shapes/elementals/air.png",
    w: { base: "100px", md: "144px" },
    h: { base: "115px", md: "150px" },
  },
  EARTH: {
    src: "/assets/images/shapes/elementals/earth.png",
    w: { base: "70px", md: "114px" },
    h: { base: "100px", md: "120px" },
  },
  FIRE: {
    src: "/assets/images/shapes/elementals/fire.png",
    w: { base: "100px", md: "144px" },
    h: { base: "115px", md: "150px" },
  },
  WATER: {
    src: "/assets/images/shapes/elementals/water.png",
    w: { base: "70px", md: "114px" },
    h: { base: "100px", md: "120px" },
  },
};

const CardBackground = ({ type }: CardBackgroundProps) => {
  return (
    <Flex
      justify="center"
      align="center"
      minH={{ base: "220px", md: "300px" }}
      w="100%"
      pos="relative"
    >
      <Image
        pos="absolute"
        src={BACKGROUNDS_SRC[type]}
        alt={`foto de fundo elemento ${type}`}
        objectFit="cover"
        w="100%"
        h="100%"
        top="0px"
      />

      <Flex
        justify="center"
        align="center"
        w={{ base: "100px", md: "160px" }}
        h={{ base: "100px", md: "160px" }}
        pos="relative"
        bgColor="black"
        borderRadius="full"
      >
        <Image
          alt={`elemento ${type}`}
          objectFit="contain"
          {...ELEMENTALS_IMAGE_PROPS[type]}
        />
      </Flex>
    </Flex>
  );
};

export default CardBackground;
