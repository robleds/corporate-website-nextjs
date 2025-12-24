import { useRef } from "react";

import { useComponentsVisibleInUI } from "contexts/ComponentsVisibleInUIContext";

import { Flex, useTheme } from "@chakra-ui/react";

import useIsVisibleInUI from "hooks/useIsVisibleInUI";

import ImageCarousel, { ImageCarouselProps } from "./components/ImageCarousel";
import Menu from "./components/Menu";

const IMAGES_TO_CAROUSEL: ImageCarouselProps["images"] = [
  {
    src: {
      base: "/assets/images/carousel/carrosel-mobile-4-min.jpg",
      sm: "/assets/images/carousel/carrosel-tablet-4-min.jpg",
      md: "/assets/images/carousel/carrosel-desktop-4-min.jpg",
    },
  },
  {
    src: {
      base: "/assets/images/carousel/carrosel-mobile-2-min.jpg",
      sm: "/assets/images/carousel/carrosel-tablet-2-min.jpg",
      md: "/assets/images/carousel/carrosel-desktop-2-min.jpg",
    },
  },
  {
    src: {
      base: "/assets/images/carousel/carrosel-mobile-1-min.jpg",
      sm: "/assets/images/carousel/carrosel-tablet-1-min.jpg",
      md: "/assets/images/carousel/carrosel-desktop-1-min.jpg",
    },
  },

  {
    src: {
      base: "/assets/images/carousel/carrosel-mobile-3-min.jpg",
      sm: "/assets/images/carousel/carrosel-tablet-3-min.jpg",
      md: "/assets/images/carousel/carrosel-desktop-3-min.jpg",
    },
  },
];

// TODO: QUANDO TROCAR O NOME DO COMP. 'Menu' ALTERAR O NOME DESSE TAMBÉM PARA FAZER SENTIDO
const CarouselWithMenu = () => {
  const { space } = useTheme();

  const imageCarouselRef = useRef(null);

  const imageCarouselIsVisibleInUI = useIsVisibleInUI(imageCarouselRef);

  useComponentsVisibleInUI({
    componentName: "homeCarousel",
    componentVisibility: imageCarouselIsVisibleInUI,
  });

  return (
    <ImageCarousel
      ref={imageCarouselRef}
      width="100%"
      images={IMAGES_TO_CAROUSEL}
      minH="630px"
      height={{ base: "75vh", sm: "65vh" }}
    >
      <Flex
        pointerEvents="none"
        width="100%"
        height="100%"
        paddingTop={`calc(${space.smNavbarHeight} + 30px)`}
      >
        <Menu />
      </Flex>
    </ImageCarousel>
  );
};

export default CarouselWithMenu;
