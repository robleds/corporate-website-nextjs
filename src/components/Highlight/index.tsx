import { Flex, Text } from "@chakra-ui/react";

import * as S from "./styles";

export interface HighlightProps {
  number: number | string;
  floatText: string;
  numberColor: string;
  explanationForNumber: string;
}

const Highlight = ({
  number,
  floatText,
  numberColor,
  explanationForNumber,
}: HighlightProps) => {
  return (
    <Flex
      gap="12px"
      alignItems="flex-start"
      flex={{ base: "1", xl: "unset" }}
      justifyContent={{ base: "center", xs: "unset" }}
    >
      <S.VerticalText>{floatText}</S.VerticalText>

      <Flex flexDirection="column">
        <Text
          fontWeight="bold"
          color={numberColor}
          height={{ base: "60px", sm: "60px", md: "100px" }}
          fontSize={{ base: "45px", sm: "40px", md: "70px", xl: "80px" }}
        >
          {number.toLocaleString("pt-BR")}
        </Text>

        <Text
          fontWeight="bold"
          color={numberColor}
          fontSize={{ base: "10px", md: "13px", lg: "18px" }}
          fontStyle="italic"
        >
          {explanationForNumber}
        </Text>
      </Flex>
    </Flex>
  );
};

export default Highlight;
