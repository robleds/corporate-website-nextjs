import {
  Box,
  Center,
  Flex,
  Text,
  useBreakpointValue,
  useTheme,
  VStack,
} from "@chakra-ui/react";

import Image from "components/Image";

import BenefitsList from "./components/BenefitsList";
import HireNowCallToAction from "./components/HireNowCallToAction";
import StepsToPortability from "./components/StepsToPortability";
import Video from "./components/Video";

const Portability = () => {
  const { space } = useTheme();

  const solarProcessImage = useBreakpointValue({
    base: "/assets/images/others/solar-process-mobile.svg",
    sm: "/assets/images/others/solar-process.png",
  });

  return (
    <Flex
      gap={{ base: "50px", md: "70px" }}
      minHeight="93vh"
      position="relative"
      flexDirection="column"
      backgroundSize="cover"
      pt={{
        base: `calc(${space.baseNavbarHeight} + 10px)`,
        sm: `calc(${space.smNavbarHeight} + 40px)`,
      }}
      pb="100px"
      backgroundPosition="center"
      backgroundImage="/assets/images/screenBackgrounds/portabilidade.jpg"
      paddingX={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Flex
        direction={{ base: "column", md: "row" }}
        justify={{ md: "space-between" }}
        gap="40px"
      >
        <Flex flex={{ md: "90%" }} direction="column" gap="30px">
          <Text
            color="gray"
            whiteSpace={{ base: "pre", sm: "normal", lg: "pre" }}
            fontSize={{
              base: "30px",
              xs: "35px",
              sm: "30px",
              lg: "40px",
              xl: "45px",
              "2xl": "50px",
            }}
            textTransform="uppercase"
            sx={{
              "@media screen and (min-width: 1200px)": {
                fontSize: "36px",
              },
            }}
          >
            Já ouviu falar em{"\n"}
            <Text
              as="span"
              color="white"
              p="6px 18px"
              fontWeight="bold"
              backgroundColor="#d68233"
            >
              Portabilidade
            </Text>
            {"\n"}
            da sua energia?
          </Text>

          <Center display={{ base: "flex", md: "none" }}>
            <Box w={{ base: "100%", sm: "70%" }}>
              <Video display="block" />
            </Box>
          </Center>

          <Text
            color="gray"
            fontSize={{ base: "22px", md: "18px", lg: "22px", xl: "24px" }}
            maxWidth="500px"
            fontWeight={700}
            sx={{
              "@media screen and (min-width: 1200px)": {
                fontSize: "19px",
              },
            }}
          >
            Em apenas 5 minutos mude a sua energia para solar:
          </Text>

          <BenefitsList />
        </Flex>

        <Flex direction="column" align="center" gap="30px">
          <Video display={{ base: "none", md: "block" }} />

          <VStack gap="30px">
            <Text
              fontWeight={700}
              fontSize={{ base: "22px", md: "18px", lg: "22px", xl: "24px" }}
              color="gray"
              sx={{
                "@media screen and (min-width: 1200px)": {
                  fontSize: "19px",
                },
              }}
            >
              Ter a portabilidade da sua energia é como fazer a assinatura de um
              serviço online: de forma inteligente, simples e rápida.
            </Text>

            <HireNowCallToAction
              titleProps={{
                fontSize: { base: "20px", md: "18px", lg: "20px", xl: "24px" },
              }}
              buttonsProps={{
                fontSize: { base: "15px", xs: "13px", lg: "15px", xl: "18px" },
              }}
            />
          </VStack>
        </Flex>
      </Flex>

      <StepsToPortability />

      <Image
        src={solarProcessImage as string}
        h={{
          base: "700px",
          sm: "200px",
          md: "300px",
          lg: "400px",
          xl: "500px",
        }}
        w="100%"
        objectFit="contain"
        alt="Processo Solar"
      />

      <HireNowCallToAction
        titleProps={{ fontSize: { base: "20px", md: "24px" } }}
        buttonsProps={{
          fontSize: { base: "15px", xs: "13px", sm: "16px", md: "18px" },
        }}
      />
    </Flex>
  );
};

export default Portability;
