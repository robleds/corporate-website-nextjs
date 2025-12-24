import { Flex } from "@chakra-ui/react";

import FormToContact from "./components/FormToContact";

interface CardWithFormToContactProps {
  title: JSX.Element;
}

const CardWithFormToCantact = ({ title }: CardWithFormToContactProps) => {
  return (
    <Flex
      gap="30px"
      direction="column"
      justify="center"
      p="30px"
      bgColor={{ sm: "#00000099" }}
      borderRadius="40px"
    >
      {title}

      <FormToContact />
    </Flex>
  );
};

export default CardWithFormToCantact;
