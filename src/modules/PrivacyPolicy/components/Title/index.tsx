import { Box, Flex, Text } from "@chakra-ui/react";

const Title = () => {
  return (
    <Flex
      borderRadius="40px"
      overflow="hidden"
      maxWidth="1200px"
      flexDirection={{ base: "column-reverse", sm: "row" }}
      height={{ base: 400, sm: 370 }}
    >
      <Flex
        flex={{ base: "1 1 50%", sm: "1 0 40%" }}
        backgroundColor="#d68233"
        alignItems="center"
        justifyContent="center"
        p={{ base: "25px", sm: "50px" }}
      >
        <Text
          color="white"
          textTransform="uppercase"
          fontSize={{ base: "30px", sm: "45px" }}
        >
          TERMOS DE USO E <strong>POLÍTICA DE PRIVACIDADE</strong>
        </Text>
      </Flex>

      <Box
        flex={{ base: "1 1 50%", sm: "1 0 60%" }}
        backgroundSize="cover"
        backgroundPosition="center"
        backgroundImage="/assets/images/cardsBackgrounds/sunset-in-company.png"
      />
    </Flex>
  );
};

export default Title;
