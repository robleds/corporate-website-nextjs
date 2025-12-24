import { Flex, Box, Text } from "@chakra-ui/react";

import Button from "components/Button";

interface ButtonWithLabelProps {
  children: React.ReactNode;
  id: string;
  label: string;
  isSelected: boolean;
  onClick: (id: string) => void;
}

const ButtonWithLabel = ({
  children,
  id,
  label,
  onClick,
  isSelected,
}: ButtonWithLabelProps) => {
  const handleOnClick = () => onClick(id);

  return (
    <Button
      __css={{ aspectRatio: 1 }}
      id={id}
      p={{ base: "20px", xs: "10px" }}
      border="3px solid white"
      borderRadius="3xl"
      isActive={isSelected}
      onClick={handleOnClick}
      _active={{ borderColor: "primary" }}
    >
      <Flex
        flexDirection={{ base: "row", xs: "column" }}
        gap={{ base: "20px", xs: "10px" }}
        align="center"
        justify={{ base: "center", xs: "unset" }}
      >
        <Box>{children}</Box>
        <Text
          fontSize={{ base: "18px", xs: "15px", md: "18px" }}
          color={isSelected ? "primary" : "white"}
          fontWeight={600}
        >
          {label}
        </Text>
      </Flex>
    </Button>
  );
};

export default ButtonWithLabel;
