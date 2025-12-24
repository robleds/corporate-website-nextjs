import { Box, Center, Flex, Text, useTheme } from "@chakra-ui/react";

import Button from "components/Button";
import Image from "components/Image";
import Link from "components/Link";

import FormToGetSolarKit from "./components/FormToGetSolarKit";
import PartnerCompaniesCard from "./components/PartnerCompaniesCard";

const SolarKit = () => {
  const { space } = useTheme();

  return (
    <Flex direction="column" gap="20px">
      <Flex
        direction="column"
        justify="space-between"
        gap="30px"
        minH={{ base: "80vh", md: "93vh" }}
        bgImage="/assets/images/screenBackgrounds/kit-solar.jpg"
        bgSize="cover"
        bgPos={{ base: "left", md: "center" }}
        pb="30px"
        pt={{
          base: `calc(${space.baseNavbarHeight} + 5px)`,
          sm: `calc(${space.smNavbarHeight} + 5px)`,
        }}
        px={{
          base: "baseSpacingHorizontalToMainWrappers",
          sm: "smSpacingHorizontalToMainWrappers",
          md: "mdSpacingHorizontalToMainWrappers",
          lg: "lgSpacingHorizontalToMainWrappers",
          xl: "xlSpacingHorizontalToMainWrappers",
        }}
      >
        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          gap={{ base: "30px", md: "100px" }}
        >
          <Flex
            flex={{ sm: "100%", md: "70%" }}
            gap="30px"
            pos="relative"
            color="white"
            flexDirection="column"
          >
            <Image
              display={{ sm: "none", md: "unset" }}
              top={{ base: "-20px", lg: "-30px" }}
              left={{
                base: "250px",
                xs: "300px",
                md: "330px",
                lg: "430px",
                xl: "480px",
              }}
              w={{ base: "90px", xs: "110px", lg: "160px", xl: "200px" }}
              h={{ base: "90px", xs: "110px", lg: "160px", xl: "200px" }}
              position="absolute"
              objectFit="contain"
              alt="placas solares"
              src="/assets/images/others/smilling-sun.png"
              sx={{
                "@media screen and (max-width: 355px)": {
                  display: "none",
                },
              }}
            />

            <Text
              textTransform="uppercase"
              fontSize={{
                base: "20px",
                xs: "23px",
                md: "25px",
                lg: "28px",
                xl: "36px",
              }}
              fontWeight="bold"
              sx={{
                "@media screen and (min-width:600px) and (max-width: 670px)": {
                  fontSize: "15px",
                },
              }}
            >
              Quer começar a gerar
              <br />
              sua própria energia e
              <br />
              <Text
                as="span"
                color="black"
                backgroundColor="primary"
                mixBlendMode="lighten"
                p="3px"
              >
                economizar até 95%
              </Text>
              <br />
              na sua conta de luz?
            </Text>

            <Text
              maxW={{ xl: "80%" }}
              fontSize={{ md: "19px", xl: "22px" }}
              sx={{
                "@media screen and (min-width:600px) and (max-width: 670px)": {
                  fontSize: "13px",
                },
              }}
            >
              Faça um financiamento simples, do tamanho da sua conta de luz
              atual, e quando quitar tenha autogeração de energia gratuitamente
              por décadas.
            </Text>

            <Center display={{ base: "flex", sm: "none" }}>
              <FormToGetSolarKit />
            </Center>

            <Text
              maxW={{ xl: "80%" }}
              fontSize={{ md: "19px", xl: "22px" }}
              sx={{
                "@media screen and (min-width:600px) and (max-width: 670px)": {
                  fontSize: "13px",
                },
              }}
            >
              A SOL conta com os melhores parceiros integradores para a
              customização do seu projeto de usina solar. Ideal para você que
              tem espaço disponível na sua residência, no comércio, na indústria
              ou até mesmo na área rural.
            </Text>
          </Flex>

          <Flex flex="30%" direction="column" align="center" gap="25px">
            <FormToGetSolarKit display={{ base: "none", sm: "flex" }} />

            <Text
              whiteSpace="pre"
              color="white"
              fontSize={{ sm: "15px", md: "18px", xl: "20px" }}
              textAlign="center"
              textTransform="uppercase"
            >
              Ou, se preferir, clique ABAIXO para{"\n"}falar agora com{" "}
              <strong>nosso consultor.</strong>
            </Text>

            <Link
              id="GTM-whatsapp-kit-solar"
              isExternal
              isButtonAsChildren
              href="https://api.whatsapp.com/send?phone=551131360251&text=Ol%C3%A1%2C%20sou%20integrador"
            >
              <Button
                w={{ sm: "200px", md: "300px" }}
                fontSize={{ sm: "14px", md: "16px" }}
                textTransform="uppercase"
                borderRadius="full"
                border="1px"
                color="white"
              >
                Quero falar com a SOL
              </Button>
            </Link>
          </Flex>
        </Flex>
      </Flex>

      <PartnerCompaniesCard display={{ base: "none", md: "flex" }} />

      <Box
        display={{ base: "block", md: "none" }}
        pb="30px"
        px={{
          base: "baseSpacingHorizontalToMainWrappers",
          sm: "smSpacingHorizontalToMainWrappers",
        }}
      >
        <PartnerCompaniesCard display="flex" />
      </Box>
    </Flex>
  );
};

export default SolarKit;
