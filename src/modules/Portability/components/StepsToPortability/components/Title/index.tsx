import { Text } from "@chakra-ui/react";

const Title = () => {
  return (
    <Text
      color="gray"
      textTransform="uppercase"
      fontSize={{
        base: "20px",
        xs: "25px",
        md: "28px",
        lg: "38px",
        xl: "43px",
      }}
    >
      A LIBERDADE DE ESCOLHER <strong>A MELHOR ENERGIA</strong> PARA VOCÊ
    </Text>
  );
};

export default Title;
