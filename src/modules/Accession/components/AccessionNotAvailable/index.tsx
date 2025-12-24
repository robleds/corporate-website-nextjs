import { Flex, Text } from "@chakra-ui/react";

import Link from "components/Link";

import useAccessionNotAvailable from "./hooks/useAccessionNotAvailable";

import * as S from "./styles";

const AccessionNotAvailable = () => {
  const { enterInQueue, isSubmitting } = useAccessionNotAvailable();

  return (
    <Flex
      h="93vh"
      minH="880px"
      alignItems="center"
      justifyContent="center"
      paddingTop="smNavbarHeight"
      backgroundImage="/assets/images/screenBackgrounds/negativa-cliente.jpg"
      backgroundPosition="center"
    >
      <Flex
        gap="40px"
        direction="column"
        align={{ sm: "center" }}
        maxW={{ base: "90%", xs: "80%", sm: "500px", md: "680px" }}
        backgroundColor="#00000088"
        borderRadius="3xl"
        p={{ base: "20px", sm: "40px" }}
        color="white"
        textAlign={{ sm: "center" }}
      >
        <Text
          textTransform="uppercase"
          fontSize={{
            base: "18px",
            xs: "24px",
            sm: "26px",
            lg: "30px",
            xl: "33px",
            "2xl": "36px",
          }}
        >
          A SUA REGIÃO<strong> AINDA NÃO ESTÁ</strong> HABILITADA PARA O
          <br />
          <Text
            as="span"
            bgColor="white"
            fontWeight="bold"
            color="black"
            mixBlendMode="lighten"
            p="3px"
          >
            FORMATO PORTABILIDADE
          </Text>
          <br />
          MAS VOCÊ PODE CONHECER O KIT SOLAR.
        </Text>

        <Text
          fontSize={{
            base: "14px",
            xs: "16px",
            sm: "17px",
            xl: "18px",
            "2xl": "20px",
          }}
          maxW={{ sm: "70%" }}
        >
          No Kit Solar nós estruturamos, em parceria com nosso time de
          integradores, um projeto customizado para a sua propriedade.
        </Text>

        <Link
          id="GTM-conhecer-kit-solar"
          isInternalPage
          isButtonAsChildren
          href="/kit-solar"
        >
          <S.Button size="lg">Quero conhecer o KIT Solar</S.Button>
        </Link>

        <Text
          fontSize={{
            base: "14px",
            xs: "16px",
            sm: "17px",
            xl: "18px",
            "2xl": "20px",
          }}
          maxW={{ sm: "70%" }}
        >
          Ou se preferir, entrar na “FILA DE ESPERA” para ser notificado quando
          houver disponibilidade na sua região.
        </Text>

        <S.Button
          id="GTM-entrar-fila-de-espera"
          size="lg"
          isLoading={isSubmitting}
          onClick={enterInQueue}
        >
          Quero entrar para fila de espera
        </S.Button>
      </Flex>
    </Flex>
  );
};

export default AccessionNotAvailable;
