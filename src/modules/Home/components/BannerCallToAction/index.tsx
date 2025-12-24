import { Flex, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Link from "components/Link";

const BannerCallToAction = () => {
  return (
    <Flex
      gap="40px"
      width="full"
      color="white"
      alignItems="center"
      flexDirection="column"
      justifyContent="center"
      backgroundImage="/assets/images/others/mar.png"
      padding={{
        base: "100px 20px 50px 20px",
        sm: "100px 50px 50px 50px",
        md: "160px",
      }}
      backgroundPosition={{ base: "center 600px", md: "bottom" }}
    >
      <Text
        textAlign="center"
        whiteSpace="pre"
        lineHeight={{
          base: "23px",
          xs: "25px",
          sm: "27px",
          md: "30px",
          lg: "40px",
        }}
        fontSize={{
          base: "19px",
          xs: "23px",
          sm: "28px",
          md: "30px",
          lg: "35px",
        }}
        sx={{
          "@media screen and (max-width: 362px)": {
            fontSize: "16px",
          },
        }}
      >
        <strong>ENERGIA SOLAR</strong> ao alcance de todos.{"\n"}
        <strong>ECONOMIA</strong> ao bolso dos brasileiros e{"\n"}
        <strong>SUSTENTABILIDADE</strong> para o planeta.
      </Text>

      <Text
        whiteSpace="pre"
        textAlign={{ base: "center", lg: "unset" }}
        fontSize={{ base: "14px", xs: "16px" }}
        sx={{
          "@media screen and (max-width: 382px)": {
            fontSize: "12px",
          },
          "@media screen and (max-width: 322px)": {
            fontSize: "11px",
          },
        }}
      >
        Reinvente agora o seu jeito de consumir energia, reduza{"\n"}gastos e
        aumente os impactos positivos no meio ambiente.
      </Text>

      {/* TODO: ADICIONAR PROP PARA REMOVER O textDecoration DE FORMA SIMPLES */}
      <Link
        id="GTM-quero-economizar-home"
        isInternalPage
        href="/adesao"
        textDecoration="unset !important"
      >
        <Button
          h={{ base: "45px", sm: "60px" }}
          fontSize={{ base: "15px", sm: "18px" }}
          size="lg"
          color="gray"
          variant="solid"
          borderRadius="full"
          textTransform="uppercase"
          backgroundColor="primary"
          fontWeight={700}
        >
          Quero economizar
        </Button>
      </Link>
    </Flex>
  );
};

export default BannerCallToAction;
