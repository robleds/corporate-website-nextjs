import { Box, Text } from "@chakra-ui/react";

import Image from "components/Image";

const FloatTitle = () => {
  return (
    <Box
      position="absolute"
      top={{ base: "35%", sm: "20%", md: "18%", lg: "25%" }}
    >
      {/* TODO: AO DECORRER DO PROJETO ACABEI COLOCANDO NOMES EM en E EM pt-BR NA PASTA DAS IMAGES, PASSAR TUDO PARA ENGLISH */}
      <Image
        w={{ base: "250px", md: "350px" }}
        h={{ base: "200px", md: "300px" }}
        position="absolute"
        top={{ base: "-40px", sm: "-50px", md: "-80px" }}
        objectFit="contain"
        alt="coração"
        src="/assets/images/shapes/heart2.png"
      />

      <Text
        position="relative"
        left={{ base: "66px", md: "80px" }}
        textTransform="uppercase"
        fontSize={{ base: "30px", sm: "35px", md: "40px" }}
        lineHeight="48px"
        color="white"
        fontWeight={500}
        whiteSpace="nowrap"
      >
        Fale com
        <br />a <strong>SOL</strong>
      </Text>
    </Box>
  );
};

export default FloatTitle;
