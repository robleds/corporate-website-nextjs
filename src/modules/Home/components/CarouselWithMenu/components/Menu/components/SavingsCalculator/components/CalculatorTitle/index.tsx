import { ResponsiveValue, Text } from "@chakra-ui/react";

interface CalculatorTitleProps {
  display: ResponsiveValue<"none" | "flex">;
}

const CalculatorTitle = ({ display }: CalculatorTitleProps) => {
  return (
    <Text
      color="gray"
      display={display}
      fontSize={{ base: "16px", xs: "14px", sm: "17px", lg: "22px" }}
      fontWeight={500}
    >
      Qual o valor médio da sua conta de luz?
    </Text>
  );
};

export default CalculatorTitle;
