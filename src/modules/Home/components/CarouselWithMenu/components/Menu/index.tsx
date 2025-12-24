import { useState } from "react";

import {
  Box,
  Flex,
  SlideFade,
  StackDivider,
  useBreakpointValue,
  VStack,
} from "@chakra-ui/react";

import Icon from "components/Icon";

import SavingsCalculator from "./components/SavingsCalculator";

import * as S from "./styles";

// TODO: ACHAR UM NOME MELHOR PARA ESSE COMP.
const Menu = () => {
  const [savingsCalculatorIsVisible, setSavingsCalculatorIsVisible] =
    useState(false);

  const unmountSavingsCalculatorOnExit = useBreakpointValue({
    base: true,
    md: false,
  });

  return (
    <Flex
      width="100%"
      height="100%"
      position="relative"
      alignItems={{ base: "flex-end", sm: "unset" }}
      justifyContent={{ base: "center", sm: "unset" }}
    >
      <VStack
        divider={
          <StackDivider
            color="gray"
            marginTop="0px !important"
            marginBottom="0px !important"
          />
        }
      >
        <S.Button
          id="GTM-calculadora-carousel"
          borderTopLeftRadius="20px"
          borderTopRightRadius="20px"
          size="lg"
          backgroundColor="#ffffffc8"
          fontSize={{ base: "16px", sm: "15px", lg: "18px" }}
          rightIcon={
            <Icon
              color="#d68233"
              as="BsPlayCircleFill"
              boxSize={{ base: "30px", sm: "24px", lg: "30px" }}
            />
          }
          onClick={() => setSavingsCalculatorIsVisible((oldVal) => !oldVal)}
        >
          Contrate sua Energia
        </S.Button>

        <S.Link isInternalPage width="full" href="/kit-solar">
          <S.Button
            size="lg"
            backgroundColor="#ffffffc8"
            fontSize={{ base: "16px", sm: "15px", lg: "18px" }}
          >
            Adquira o seu Kit Solar
          </S.Button>
        </S.Link>

        <S.Link href="https://blog.sejasol.com.br/" isExternal width="full">
          <S.Button
            borderBottomLeftRadius="20px"
            borderBottomRightRadius="20px"
            size="lg"
            backgroundColor="#ffffffc8"
            fontSize={{ base: "16px", sm: "15px", lg: "18px" }}
          >
            SOL News
          </S.Button>
        </S.Link>
      </VStack>

      <Box
        pointerEvents={savingsCalculatorIsVisible ? "auto" : "none"}
        left="0"
        position={{ base: "absolute", md: "static" }}
      >
        <SlideFade
          offsetY="-30px"
          in={savingsCalculatorIsVisible}
          unmountOnExit={unmountSavingsCalculatorOnExit}
        >
          <SavingsCalculator
            onClose={() => setSavingsCalculatorIsVisible(false)}
          />
        </SlideFade>
      </Box>
    </Flex>
  );
};

export default Menu;
