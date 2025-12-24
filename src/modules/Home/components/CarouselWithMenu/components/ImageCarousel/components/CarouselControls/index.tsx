import { Box, Flex } from "@chakra-ui/react";

import Icon from "components/Icon";

import * as S from "./styles";

interface CarouselControlsProps {
  onNextImage: () => void;
  onPrevImage: () => void;
  totalNumberImages: number;
  numberOfCurrentImage: number;
  onSelectSpecificImage: (numberOfImageToScroll: number) => void;
}

const CarouselControls = ({
  onNextImage,
  onPrevImage,
  totalNumberImages,
  numberOfCurrentImage,
  onSelectSpecificImage,
}: CarouselControlsProps) => {
  return (
    <>
      <Box position="absolute" zIndex={3} left="-10px" top="calc(50% - 30px)">
        <S.ArrowLeftButton size="lg" onClick={onPrevImage} variant="outline">
          <Icon as="AiOutlineLeft" boxSize="30px" />
        </S.ArrowLeftButton>
      </Box>

      <Flex
        width="full"
        bottom="0px"
        position="absolute"
        marginBottom="10px"
        justifyContent="center"
      >
        {Array.from({ length: totalNumberImages }, (_, idx) => idx + 1).map(
          (imageNumber) => (
            <S.ChangeToSpecificImageButton
              size="unset"
              key={imageNumber}
              variant="outline"
              isActive={numberOfCurrentImage === imageNumber}
              onClick={() => onSelectSpecificImage(imageNumber)}
            />
          )
        )}
      </Flex>

      <Box position="absolute" right="-10px" top="calc(50% - 30px)">
        <S.ArrowRightButton size="lg" onClick={onNextImage} variant="outline">
          <Icon as="AiOutlineRight" boxSize="30px" />
        </S.ArrowRightButton>
      </Box>
    </>
  );
};

export default CarouselControls;
