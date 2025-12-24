import { forwardRef, useRef } from "react";

import { Box, Flex, ResponsiveValue } from "@chakra-ui/react";

import CarouselControls from "./components/CarouselControls";

import useImageCarousel from "./hooks/useImageCarousel";

import * as S from "./styles";

interface Images {
  src: ResponsiveValue<string>;

  children?: React.ReactNode;
  imageSize?: ResponsiveValue<string>;
  imagePosition?: ResponsiveValue<string>;
}

export interface ImageCarouselProps {
  width: string;
  images: Images[];
  children: JSX.Element;
  height: ResponsiveValue<string>;

  minH?: ResponsiveValue<string>;
}

/**
 * To use this component the children's must have pointer events
 */
const ImageCarousel = forwardRef<HTMLDivElement, ImageCarouselProps>(
  ({ width, height, minH, images, children }, ref) => {
    const totalNumberImages = images.length;

    const imagesWrapperRef = useRef<HTMLDivElement>(null);

    const {
      scrollToImage,
      numberOfCurrentImage,
      handleNextCarouselImage,
      handlePrevCarouselImage,
      handleOnScroll,
    } = useImageCarousel({ imagesWrapperRef, totalNumberImages });

    return (
      <Box
        ref={ref}
        width={width}
        height={height}
        minH={minH}
        pos="relative"
        overflow="hidden"
      >
        <Flex
          pos="relative"
          width="100%"
          height="100%"
          overflowX="scroll"
          ref={imagesWrapperRef}
          scrollSnapType="x mandatory"
          sx={S.removeScrollbar}
          onScroll={handleOnScroll}
        >
          {images.map((props, idx) => (
            <S.BoxImage
              key={idx}
              backgroundImage={props.src}
              backgroundPosition={props.imagePosition}
              backgroundSize={props.imageSize}
            >
              {props.children}
            </S.BoxImage>
          ))}
        </Flex>

        <Box
          top="0px"
          left="0px"
          width="100%"
          height="100%"
          position="absolute"
          padding={{ base: "0px 0px 50px 0px", xs: "0px 50px 50px 50px" }}
          pointerEvents="none"
        >
          {children}
        </Box>

        <CarouselControls
          totalNumberImages={totalNumberImages}
          onSelectSpecificImage={scrollToImage}
          onNextImage={handleNextCarouselImage}
          onPrevImage={handlePrevCarouselImage}
          numberOfCurrentImage={numberOfCurrentImage}
        />
      </Box>
    );
  }
);

export default ImageCarousel;
