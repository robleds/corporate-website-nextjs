import { Box, Flex, Text } from "@chakra-ui/react";

import CardBackground from "./components/CardBackground";

export type ElementalsTypes = "WATER" | "EARTH" | "AIR" | "FIRE";

export interface ElementalCardProps {
  type: ElementalsTypes;
  title: string;
  description: JSX.Element;
}

const ELEMENTALS_DICTIONARY: Record<ElementalsTypes, string> = {
  AIR: "Ar",
  EARTH: "Terra",
  FIRE: "Fogo",
  WATER: "Água",
};

const CARD_BACKGROUND: Record<ElementalsTypes, string> = {
  AIR: "#6b87b8",
  EARTH: "#d68233",
  FIRE: "#961731",
  WATER: "#457a7c",
};

const ElementalCard = ({ description, title, type }: ElementalCardProps) => {
  return (
    <Flex
      gap="25px"
      backgroundColor={CARD_BACKGROUND[type]}
      w="100%"
      h={{ base: "auto", sm: "690px" }}
      direction="column"
      borderRadius="2xl"
      overflow="hidden"
      color="white"
    >
      <CardBackground type={type} />

      <Flex
        direction="column"
        gap="25px"
        p={{
          base: "0px 40px 50px 40px",
          sm: "0px 10px 50px 10px",
          md: "0px 40px 50px 40px",
        }}
      >
        <Text
          textTransform="uppercase"
          fontWeight="bold"
          mt="20px"
          fontSize={{
            base: "22px",
            sm: "25px",
            md: "27px",
            lg: "32px",
            xl: "30px",
            "2xl": "38px",
          }}
        >
          {`${ELEMENTALS_DICTIONARY[type]} // ${title}`}
        </Text>

        <Box
          fontSize={{
            base: "17px",
            md: "18px",
            lg: "20px",
            xl: "22px",
            "2xl": "24px",
          }}
        >
          {description}
        </Box>
      </Flex>
    </Flex>
  );
};

export default ElementalCard;
