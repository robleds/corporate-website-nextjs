import { RefObject, useCallback, useEffect, useState } from "react";

import useTimeout from "hooks/useTimeout";

interface useImageCarouselProps {
  totalNumberImages: number;
  imagesWrapperRef: RefObject<HTMLDivElement>;
}

const useImageCarousel = ({
  imagesWrapperRef,
  totalNumberImages,
}: useImageCarouselProps) => {
  const [numberOfCurrentImage, setNumberOfCurrentImage] = useState(1);

  const getLeftScrollPositionsFromImages = () => {
    const images = imagesWrapperRef.current?.childNodes;

    if (!images) return [0];

    const imagesArry = Array.from(images);

    const onlyOffsetLeft = imagesArry.map(
      (child: any) => child.offsetLeft as number
    );

    return onlyOffsetLeft;
  };

  const scrollToImage = useCallback(
    (numberOfImageToScroll: number) => {
      const leftScrollPositionsFromImages = getLeftScrollPositionsFromImages();

      const nextLeftScrollPosition =
        leftScrollPositionsFromImages[numberOfImageToScroll - 1];

      imagesWrapperRef.current?.scrollTo({ left: nextLeftScrollPosition });

      setNumberOfCurrentImage(numberOfImageToScroll);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [imagesWrapperRef]
  );

  const handleNextCarouselImage = useCallback(() => {
    const supposedNextImageNumber = numberOfCurrentImage + 1;

    const numberOfNextImage =
      supposedNextImageNumber > totalNumberImages ? 1 : supposedNextImageNumber;

    scrollToImage(numberOfNextImage);
  }, [scrollToImage, numberOfCurrentImage, totalNumberImages]);

  const handlePrevCarouselImage = useCallback(() => {
    const supposedNextImageNumber = numberOfCurrentImage - 1;

    const numberOfNextImage =
      supposedNextImageNumber < 1 ? totalNumberImages : supposedNextImageNumber;

    scrollToImage(numberOfNextImage);
  }, [scrollToImage, numberOfCurrentImage, totalNumberImages]);

  const handleSetNumberOfCurrentImageOnScroll = () => {
    const leftScrollPositionsFromImages = getLeftScrollPositionsFromImages();

    const currentCarouselScrollLeft = imagesWrapperRef.current?.scrollLeft;

    if (typeof currentCarouselScrollLeft === "undefined") return;

    const currentImageIndex = leftScrollPositionsFromImages.findIndex(
      (leftImagePos) => Math.abs(leftImagePos - currentCarouselScrollLeft) < 60
    );

    if (currentImageIndex < 0) return;

    setNumberOfCurrentImage(currentImageIndex + 1);
  };

  const {
    dispatchRestartTimeout:
      restartTimeoutOfHandleSetNumberOfCurrentImageOnScroll,
  } = useTimeout(handleSetNumberOfCurrentImageOnScroll, 500);

  const { dispatchRestartTimeout: restartTimeoutOfHandleNextCarouselImage } =
    useTimeout(handleNextCarouselImage, 6000);

  useEffect(restartTimeoutOfHandleNextCarouselImage, [
    numberOfCurrentImage,
    restartTimeoutOfHandleNextCarouselImage,
  ]);

  return {
    scrollToImage,
    numberOfCurrentImage,
    handleNextCarouselImage,
    handlePrevCarouselImage,
    handleOnScroll: restartTimeoutOfHandleSetNumberOfCurrentImageOnScroll,
  };
};

export default useImageCarousel;
