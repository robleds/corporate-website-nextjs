import { Box, Flex, Text } from "@chakra-ui/react";

import Image from "components/Image";

export interface StepProps {
  stepNumber: number;
  stepBackgroundSrc: string;
  title: string;
  description: string;
}

const Step = ({
  stepNumber,
  description,
  title,
  stepBackgroundSrc,
}: StepProps) => {
  return (
    <Flex gap="50px" ml={{ base: "30px", md: "unset" }}>
      <Box position="relative">
        <Image
          w="100px"
          h="100px"
          position="absolute"
          top={{ base: "-20px", lg: "-10px", xl: "0px" }}
          objectFit="contain"
          left="-35px"
          alt="forma abstrata"
          src={stepBackgroundSrc}
        />

        <Text
          fontWeight="bold"
          fontSize={{ base: "45px", lg: "50px", xl: "60px" }}
          position="relative"
        >
          {stepNumber}
        </Text>
      </Box>

      <Flex gap="15px" direction="column">
        <Text
          color="gray"
          whiteSpace="pre-line"
          fontSize={{ base: "20px", lg: "22px", xl: "25px" }}
          fontWeight="bold"
        >
          {title}
        </Text>

        <Text
          color="gray"
          whiteSpace="pre-line"
          fontSize={{ base: "17px", lg: "18px", xl: "20px" }}
        >
          {description}
        </Text>
      </Flex>
    </Flex>
  );
};

export default Step;
