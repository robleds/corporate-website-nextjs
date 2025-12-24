import { Box, Flex, Text } from "@chakra-ui/react";

import Image from "components/Image";

export interface StepProps {
  title: string;
  stepNumber: number;
  stepBackgroundSrc: string;
  description: string | JSX.Element;
}

const Step = ({
  title,
  stepNumber,
  description,
  stepBackgroundSrc,
}: StepProps) => {
  return (
    <Flex
      gap="11px"
      maxWidth="280px"
      flexDirection="column"
      alignItems="flex-start"
    >
      <Flex justify="center" position="relative">
        <Image
          top={{ base: "5px", md: "-5px", xl: "0px" }}
          left={{ base: "-27px", md: "-35px" }}
          w={{ base: "70px", md: "100px" }}
          h={{ base: "70px", md: "100px" }}
          position="absolute"
          objectFit="contain"
          alt="forma abstrata"
          src={stepBackgroundSrc}
        />

        <Box position="relative">
          <Text
            fontSize={{ base: "50px", md: "60px", xl: "67px" }}
            fontWeight={700}
            color="#0F242F"
          >
            {stepNumber}
          </Text>
        </Box>
      </Flex>

      <Text
        color="white"
        fontWeight="bold"
        textTransform="uppercase"
        fontSize={{ base: "17px", md: "18px", xl: "20px" }}
      >
        {title}
      </Text>

      <Text
        color="white"
        w="90%"
        fontSize={{ base: "16px", md: "17px", xl: "19px" }}
      >
        {description}
      </Text>
    </Flex>
  );
};

export default Step;
