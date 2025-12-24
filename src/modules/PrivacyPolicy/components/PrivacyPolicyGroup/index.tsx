import {
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionPanel,
  Box,
  Flex,
  Text,
} from "@chakra-ui/react";

import Icon from "components/Icon";
import Image, { ImageProps } from "components/Image";

interface AccordionsItems {
  title: string;
  description: JSX.Element;
}

export interface PrivacyPolicyGroupProps {
  accordionsItems: AccordionsItems[];
  defaultIndex?: number | number[];
  title: {
    desciption: string;
    imageProps: ImageProps;
  };
}

// TODO: TROCAR O NOME DESSE COMP.
const PrivacyPolicyGroup = ({
  defaultIndex,
  title,
  accordionsItems,
}: PrivacyPolicyGroupProps) => {
  return (
    <Flex
      gap={{ base: "30px", sm: "50px" }}
      direction={{ base: "column", sm: "row" }}
      justify="flex-start"
      align={{ base: "center", sm: "flex-start" }}
    >
      <Flex gap="15px" direction="column" align="center" color="#d68233">
        {/* TODO: PASSAR A UTILIZAR O COMPONENTE INTERNO 'Image' PARA USO DE IMAGENS */}
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image {...title.imageProps} />

        <Text
          textTransform="uppercase"
          fontWeight="bold"
          width="fit-content"
          whiteSpace="nowrap"
        >
          {title.desciption}
        </Text>
      </Flex>

      <Accordion allowToggle index={defaultIndex} width="100%">
        {accordionsItems.map(({ description, title }, idx) => (
          <AccordionItem key={idx}>
            {({ isExpanded }) => (
              <>
                <AccordionButton>
                  <Box flex="1" textAlign="left" textTransform="uppercase">
                    {title}
                  </Box>
                  {isExpanded ? (
                    <Icon as="MdArrowDropUp" color="#D68233" boxSize="30px" />
                  ) : (
                    <Icon as="MdArrowDropDown" color="#D68233" boxSize="30px" />
                  )}
                </AccordionButton>
                <AccordionPanel>{description}</AccordionPanel>
              </>
            )}
          </AccordionItem>
        ))}
      </Accordion>
    </Flex>
  );
};

export default PrivacyPolicyGroup;
