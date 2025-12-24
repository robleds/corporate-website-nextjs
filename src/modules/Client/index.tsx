import { LoginResponse } from "services/api/modules/users/usersTypes";

import { AspectRatio, Flex, Text, useTheme } from "@chakra-ui/react";

import Image from "components/Image";

export interface ClientProps {
  user: LoginResponse;
}

const Client = ({ user }: ClientProps) => {
  const { space } = useTheme();

  return (
    <Flex
      align="center"
      justify={{ base: "center", lg: "flex-end" }}
      minH="93vh"
      pos="relative"
      bgPos="center"
      bgImage="/assets/images/screenBackgrounds/cliente.jpg"
      pb="100px"
      pt={{
        base: `calc(${space.baseNavbarHeight} + 50px)`,
        sm: "smNavbarHeight",
      }}
      px={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Image
        src="/assets/images/others/mapa-brasil.png"
        objectFit="contain"
        alt="mapa"
        position="absolute"
        objectPosition="top"
        left={{ sm: "-30%" }}
        h="90%"
        w="96%"
      />
      <Flex
        direction="column"
        gap={{ base: "10px", sm: "40px" }}
        w={{ base: "100%", sm: "500px", md: "700px" }}
        pos="relative"
        color="white"
        p="30px"
        borderRadius="30px"
        border="1px solid #685d5d"
        backgroundColor="#000000b8"
      >
        <Text fontSize={{ base: "26px", lg: "36px" }}>
          Olá, <strong>{user.name}!</strong>
        </Text>

        <Text fontSize={{ base: "15px", sm: "18px", lg: "20px" }}>
          A SOL está presente em todo o Brasil. Produzimos especialmente esse
          vídeo pra você ver o caminho da sua energia, diretamente da usina
          solar de Patrocínio em Minas Gerais.
        </Text>

        <AspectRatio
          alignSelf="center"
          ratio={16 / 9}
          w={{ base: "100%", sm: "85%" }}
        >
          <video autoPlay muted controls loop>
            <source src="https://site-institucional-bucket.s3.amazonaws.com/SOL-o_caminho_da_sua_energia-montagem-final.mp4" />
            Your browser does not support the video tag.
          </video>
        </AspectRatio>

        <Flex justifyContent="space-between">
          <Flex
            whiteSpace="pre-line"
            fontSize={{ base: "12px", xs: "14px", sm: "20px", lg: "30px" }}
            fontWeight="bold"
            flexDirection="column"
            justifyContent="center"
          >
            <Text>
              Era{" "}
              <Text
                as="span"
                backgroundColor="primary"
                color="white"
                textAlign="center"
              >
                SOL
              </Text>
              {"\n"}
              que te faltava
            </Text>
          </Flex>

          <Text
            fontSize={{ base: "12px", xs: "14px", sm: "18px", lg: "20px" }}
            textAlign="end"
            whiteSpace="pre"
            alignSelf="center"
            textTransform="uppercase"
          >
            Equipe{"\n"}
            <strong>SOL Copérnico</strong>
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Client;
