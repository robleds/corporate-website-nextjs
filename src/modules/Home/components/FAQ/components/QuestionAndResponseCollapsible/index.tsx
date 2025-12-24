import { Collapse, Flex, Text, useDisclosure } from "@chakra-ui/react";

import Button from "components/Button";

interface QuestionAndResponseCollapsibleProps {
  question: string;
  response: React.ReactNode;
}

const QuestionAndResponseCollapsible = ({
  question,
  response,
}: QuestionAndResponseCollapsibleProps) => {
  const { isOpen, onToggle } = useDisclosure();

  return (
    <Flex color="gray" flexDirection="column">
      <Button
        textAlign="start"
        onClick={onToggle}
        variant="unstyled"
        whiteSpace="pre-line"
      >
        <Flex gap="15px" alignItems="center">
          <Text
            w="20px"
            color="#E0A463"
            fontSize="40px"
            fontWeight="light"
            lineHeight="0px"
          >
            {isOpen ? "-" : "+"}
          </Text>

          <Text fontWeight="bold" fontSize="15px">
            {question}
          </Text>
        </Flex>
      </Button>

      <Collapse in={isOpen}>
        <Text fontSize="17px" ml="35px" mt={{ base: "20px", xs: "unset" }}>
          {response}
        </Text>
      </Collapse>
    </Flex>
  );
};

export default QuestionAndResponseCollapsible;
