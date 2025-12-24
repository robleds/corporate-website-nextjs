import { ResponsiveValue, Text } from "@chakra-ui/react";

interface TitleProps {
  display: ResponsiveValue<"none" | "block">;
}

const Title = ({ display }: TitleProps) => {
  return (
    <Text
      display={display}
      fontWeight="bold"
      textTransform="uppercase"
      color="white"
      fontSize={{
        base: "30px",
        sm: "34px",
        md: "38px",
        lg: "44px",
        "2xl": "50px",
      }}
    >
      Conheça a{" "}
      <Text as="span" color="primary">
        sol
      </Text>
    </Text>
  );
};

export default Title;
