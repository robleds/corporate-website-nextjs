import {
  SliderFilledTrack,
  SliderTrack,
  Slider as ChakraSlider,
  SliderThumb,
} from "@chakra-ui/react";

import Image from "components/Image";

interface SliderProps {
  value: number;
  onChange: (newSliderVal: number) => any;
}

const Slider = ({ onChange, value }: SliderProps) => {
  return (
    <ChakraSlider
      min={0.01}
      max={20000}
      step={1.27}
      value={value}
      onChange={onChange}
    >
      <SliderTrack backgroundColor="lightgray">
        <SliderFilledTrack backgroundColor="#d68233" />
      </SliderTrack>

      <SliderThumb
        boxSize="40px"
        backgroundColor="transparent !important"
        boxShadow="none !important"
      >
        <Image
          w="40px"
          h="40px"
          objectFit="contain"
          alt="folha"
          src="/assets/images/icons/leaf.png"
        />
      </SliderThumb>
    </ChakraSlider>
  );
};

export default Slider;
