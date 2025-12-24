import Image from "next/image";

import { Box, Flex, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Link from "components/Link";

const PLATFORMS_IMAGES = [
  {
    alt: "hbomax logo",
    height: { base: "25px" },
    width: { base: "70px", lg: "91px" },
    src: "/assets/images/streamingPlatforms/hbomax.png",
  },
  {
    alt: "netflix logo",
    height: { base: "70px" },
    width: { base: "70px", lg: "91px" },
    src: "/assets/images/streamingPlatforms/netflix.png",
  },
  {
    alt: "globoplay logo",
    height: { base: "25px" },
    width: { base: "70px", lg: "94px" },
    src: "/assets/images/streamingPlatforms/globoplay.png",
  },
];

const HireNowCard = () => {
  return (
    <Flex
      gap="15px"
      justify="space-between"
      bgRepeat="no-repeat"
      bgSize="200% 400%"
      bgImage="/assets/images/cardsBackgrounds/contrate.png"
      bgPos={{ base: "center -250px", sm: "center -300px" }}
      color="white"
      borderRadius="30px"
      padding={{
        base: "30px 20px 30px 20px",
        md: "40px",
        lg: "50px",
        xl: "70px",
      }}
    >
      <Flex flex="1" gap="16px" flexDirection="column" alignItems="flex-start">
        {/* TODO: COMEÇAR A UTILIZAR A PROP size NOS Text */}
        <Text
          lineHeight={{
            base: "20px",
            sm: "30px",
            md: "35px",
            lg: "50px",
            xl: "60px",
          }}
          whiteSpace="pre"
          textTransform="uppercase"
          fontSize={{ base: "20px", xs: "30px", lg: "40px", xl: "60px" }}
        >
          STREAMING GRÁTIS{"\n"}COM <strong>SOL PLAY</strong>
        </Text>

        <Text fontSize="18px" lineHeight="20px" whiteSpace="pre-line">
          Faça a portabilidade agora e ganhe um{"\n"} serviço de streaming.
        </Text>

        <Link
          id="GTM-SOL-play-cards-home"
          isInternalPage
          isButtonAsChildren
          href="/adesao"
        >
          <Button
            border="2px solid white"
            borderRadius="full"
            textTransform="uppercase"
            fontFamily="Montserrat, system-ui"
          >
            SAIBA MAIS
          </Button>
        </Link>
      </Flex>

      <Flex
        gap="20px"
        alignItems="flex-end"
        flexDirection="column"
        justifyContent="space-between"
        display={{ base: "none", sm: "flex" }}
      >
        <Flex
          flexWrap="wrap"
          alignItems="center"
          justifyContent="flex-end"
          gap={{ sm: "10px", lg: "40px" }}
          width={{ sm: "200px", md: "100%" }}
        >
          {PLATFORMS_IMAGES.map(({ alt, height, src, width }, idx) => (
            <Box key={idx} height={height} width={width} position="relative">
              <Image objectFit="contain" alt={alt} src={src} layout="fill" />
            </Box>
          ))}
        </Flex>

        <Box
          position="relative"
          height={{ sm: "50px", md: "95px", lg: "115px" }}
          width={{ sm: "150px", md: "250px", lg: "270px" }}
        >
          <Image
            layout="fill"
            alt="sol play logo"
            objectFit="contain"
            src="/assets/images/logo/sol-play.png"
          />
        </Box>
      </Flex>
    </Flex>
  );
};

export default HireNowCard;
