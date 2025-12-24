import { BsCircleFill } from "react-icons/bs";

import { Flex, List, ListIcon, ListItem } from "@chakra-ui/react";

const BenefitsList = () => {
  return (
    <List
      spacing={6}
      fontSize={{ base: "22px", md: "18px", lg: "22px", xl: "24px" }}
      color="gray"
      maxW="500px"
      sx={{
        "@media screen and (min-width: 1200px)": {
          fontSize: "19px",
        },
      }}
    >
      <ListItem>
        <Flex align="center" gap={{ base: "20px", md: "6px", lg: "20px" }}>
          <ListIcon width="20px" as={BsCircleFill} color="#D68233" />
          Sem custos
        </Flex>
      </ListItem>
      <ListItem>
        <Flex align="center" gap={{ base: "20px", md: "6px", lg: "20px" }}>
          <ListIcon width="20px" as={BsCircleFill} color="#D68233" />
          Sem burocracias
        </Flex>
      </ListItem>
      <ListItem>
        <Flex align="center" gap={{ base: "20px", md: "6px", lg: "20px" }}>
          <ListIcon width="20px" as={BsCircleFill} color="#D68233" />
          Sem obras
        </Flex>
      </ListItem>
    </List>
  );
};

export default BenefitsList;
