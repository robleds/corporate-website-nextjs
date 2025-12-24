import { Text } from "@chakra-ui/react";

const Title = () => {
  return (
    <Text
      textTransform="uppercase"
      fontSize={{ base: "20px", xs: "25px", sm: "30px", md: "40px" }}
      color="white"
      maxWidth="1000px"
      whiteSpace="pre-line"
    >
      Faça a sua portabilidade agora{"\n"}e{" "}
      <Text as="span" backgroundColor="#457A7D">
        economize até 26%
      </Text>{" "}
      na{"\n"}
      tarifa da sua conta de luz
    </Text>
  );
};

export default Title;
