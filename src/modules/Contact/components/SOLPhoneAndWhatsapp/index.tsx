import { Flex, Text } from "@chakra-ui/react";

import Icon from "components/Icon";
import Link from "components/Link";

import * as S from "./styles";

const SOLPhoneAndWhatsapp = () => {
  return (
    <Flex
      justify="space-between"
      align="center"
      gap={{ base: "10px", xs: "15px" }}
      color={{ base: "gray", sm: "white" }}
    >
      <Link isExternal href="tel:08000680800">
        <Text fontSize={{ base: "15px", xs: "unset" }} fontWeight={700}>
          0800 068 0800
        </Text>
      </Link>

      <Link
        id="GTM-whatsapp-contato"
        href="https://api.whatsapp.com/send?phone=551131360251&text=Ol%C3%A1,%20quero%20falar%20com%20a%20SOL!"
        isExternal
        isButtonAsChildren
      >
        <S.Button
          rightIcon={
            <Icon
              color={{ base: "gray", sm: "white" }}
              as="BsWhatsapp"
              boxSize={{ base: "20px", xs: "26px" }}
            />
          }
        >
          WhatsApp
        </S.Button>
      </Link>
    </Flex>
  );
};

export default SOLPhoneAndWhatsapp;
