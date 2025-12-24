import { Center, Flex, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Image from "components/Image";
import Link from "components/Link";

import Slogan from "./components/Slogan";

const PLATFORMS_IMAGES = [
  {
    alt: "hbomax logo",
    height: { base: "25px" },
    width: { base: "90px", lg: "121px", xl: "121px" },
    src: "/assets/images/streamingPlatforms/hbomax.png",
  },
  {
    alt: "netflix logo",
    height: { base: "70px" },
    width: { base: "90px", lg: "121px", xl: "124px" },
    src: "/assets/images/streamingPlatforms/netflix.png",
  },
  {
    alt: "globoplay logo",
    height: { base: "25px" },
    width: { base: "90px", lg: "121px", xl: "121px" },
    src: "/assets/images/streamingPlatforms/globoplay.png",
  },
];

const SOLPlay = () => {
  return (
    <Flex
      h="93vh"
      minH={{ base: "1200px", xs: "1000px", md: "800px" }}
      position="relative"
      paddingBottom="50px"
      alignItems="flex-end"
      backgroundSize="cover"
      backgroundPosition={{
        base: "68% -200px",
        sm: "center -250px",
        md: "center",
      }}
      backgroundImage={{
        base: "/assets/images/screenBackgrounds/sol-play-mobile.jpg",
        md: "/assets/images/screenBackgrounds/sol-play.png",
      }}
      backgroundRepeat="no-repeat"
      backgroundColor="#110700"
      paddingX={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Flex
        direction={{ base: "column", xs: "unset" }}
        gap={{ base: "20px", md: "70px" }}
        top={{ base: "130px", sm: "150px" }}
        position="absolute"
        justifyContent="flex-start"
        left={{
          base: "baseSpacingHorizontalToMainWrappers",
          sm: "smSpacingHorizontalToMainWrappers",
          md: "mdSpacingHorizontalToMainWrappers",
          lg: "lgSpacingHorizontalToMainWrappers",
          xl: "xlSpacingHorizontalToMainWrappers",
        }}
      >
        <Slogan />
      </Flex>

      <Flex
        direction={{ base: "column", md: "row" }}
        justifyContent="space-between"
        flex="1"
        gap={{ base: "50px", sm: "40px" }}
        px={{ base: "20px", sm: "50px", md: "unset" }}
      >
        <Flex
          flexDirection="column"
          justify="flex-end"
          gap={{ base: "20px" }}
          color="white"
          maxWidth={{ md: "400px", lg: "526px" }}
        >
          <Text
            textTransform="uppercase"
            fontSize={{ base: "20px", md: "25px", xl: "32px" }}
            fontWeight={300}
          >
            ENERGIA <strong>LIMPA</strong> PARA O PLANETA E{" "}
            <strong>ECONÔMICA</strong> PARA O SEU BOLSO.
          </Text>

          <Text fontSize={{ base: "18px", sm: "20px", md: "16px", xl: "20px" }}>
            E ainda com acesso de 1 mês <strong>GRATUITO</strong> ao streaming
            que você mais gosta. Filmes, séries e muitos conteúdos para curtir
            com a família e os amigos.
          </Text>
        </Flex>

        <Flex
          flexDirection="column"
          gap={{ base: "30px", lg: "70px" }}
          color="white"
        >
          <Flex
            flexWrap="wrap"
            alignItems="center"
            justifyContent="space-between"
            gap={{ base: "10px", lg: "20px" }}
            width={{ base: "100%" }}
          >
            <Text
              fontSize={{ base: "18px", sm: "23px" }}
              fontWeight="bold"
              textAlign={{ base: "center", lg: "unset" }}
            >
              Se interessou? Seja um cliente SOL e garanta agora mesmo!
            </Text>
          </Flex>

          <Flex
            justify={{ base: "center", lg: "space-between" }}
            align={{ base: "center" }}
            gap={{ base: "30px", xl: "unset" }}
            wrap="wrap"
            mt="auto"
          >
            {PLATFORMS_IMAGES.map(({ alt, height, src, width }, idx) => (
              <Image
                key={idx}
                h={height}
                w={width}
                objectFit="contain"
                alt={alt}
                src={src}
              />
            ))}

            <Center flex={{ base: "100%", md: "unset" }}>
              <Link
                id="GTM-quero-participar"
                isButtonAsChildren
                isInternalPage
                href="/portabilidade"
              >
                <Button
                  border="2px solid"
                  borderRadius="full"
                  textTransform="uppercase"
                >
                  Quero participar
                </Button>
              </Link>
            </Center>
          </Flex>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default SOLPlay;
