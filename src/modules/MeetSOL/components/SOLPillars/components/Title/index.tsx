import { Box, Flex, Text } from "@chakra-ui/react";

const Title = () => {
  return (
    <Flex
      direction="column"
      align="center"
      fontSize={{ sm: "19px", md: "24px", lg: "30px" }}
      textTransform="uppercase"
      textAlign="center"
      whiteSpace="pre-line"
    >
      <Text color="gray">
        <strong>Nossos 4 pilares:</strong> Sustentabilidade, Brasilidade,{"\n"}
        Energia Segura e Economia & Credibilidade são a base para nos
      </Text>

      <Box backgroundColor="#d68233" borderRadius="md" p="2px 5px">
        <Text color="white" fontWeight="bold">
          tornarmos a maior empresa de energia solar do país.
        </Text>
      </Box>
    </Flex>
  );
};

export default Title;
