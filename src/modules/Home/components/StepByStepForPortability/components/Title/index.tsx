import Image from "next/image";

import { Box, Flex, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Link from "components/Link";

const Title = () => {
  return (
    <Flex
      position="relative"
      flexDirection="column"
      marginRight={{ lg: "20px", xl: "unset" }}
    >
      <Text
        color="white"
        whiteSpace="pre"
        textTransform="uppercase"
        lineHeight={{
          base: "25px",
          xs: "35px",
          lg: "30px",
          xl: "35px",
        }}
        fontSize={{
          base: "20px",
          xs: "30px",
          sm: "27px",
          md: "30px",
          lg: "25px",
          xl: "30px",
        }}
      >
        Passo a passo{"\n"}para a <strong>portabilidade</strong>
        {"\n"}da sua energia.
      </Text>

      <Box
        position="absolute"
        top="0px"
        left={{ lg: "-20px", xl: "-50px" }}
        display={{ base: "none", lg: "block" }}
      >
        <Image
          height="287px"
          width="257px"
          alt="risco amarelo"
          objectFit="contain"
          src="/assets/images/others/risco-amarelo.png"
        />
      </Box>

      <Link
        id="GTM-passo-a-passo-portabilidade-home"
        w="50%"
        alignSelf={{ base: "center", lg: "normal" }}
        my={{ base: "20px", lg: "80px" }}
        isInternalPage
        href="/portabilidade"
        isButtonAsChildren
      >
        <Button
          size="lg"
          color="gray"
          variant="solid"
          borderRadius="full"
          textTransform="uppercase"
          backgroundColor="primary"
          fontWeight={700}
        >
          Saiba mais
        </Button>
      </Link>
    </Flex>
  );
};

export default Title;
