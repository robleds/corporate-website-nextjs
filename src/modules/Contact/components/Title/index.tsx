import { ResponsiveValue, Text } from "@chakra-ui/react";

interface TitleProps {
  display: ResponsiveValue<"block" | "none">;
}

const Title = ({ display }: TitleProps) => {
  return (
    <Text
      display={display}
      color="white"
      textTransform="uppercase"
      fontSize="25px"
    >
      MANDE UMA{" "}
      <Text
        as="span"
        backgroundColor={{ base: "#457A7C", sm: "primary" }}
        fontWeight={600}
      >
        MENSAGEM
      </Text>{" "}
      PARA A GENTE!
    </Text>
  );
};

export default Title;
