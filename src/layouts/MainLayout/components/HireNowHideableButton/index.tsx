import { Flex } from "@chakra-ui/react";

import Link from "components/Link";

import * as S from "./styles";

const HireNowHideableButton = () => {
  return (
    <Flex
      as="div"
      position="fixed"
      bottom={0}
      zIndex={10}
      height="52px"
      width="100%"
    >
      <Flex
        as="nav"
        gap="20px"
        width="full"
        paddingY="10px"
        justifyContent="center"
        backgroundColor="#d68233"
      >
        <Link
          id="GTM-contratar-energia-float"
          isButtonAsChildren
          href="/adesao"
          isInternalPage
        >
          <S.Button
            size="sm"
            width={{ base: "170px", sm: "250px" }}
            fontSize={{ base: "12px", sm: "16px" }}
          >
            Contrate sua Energia
          </S.Button>
        </Link>

        <Link
          isButtonAsChildren
          display={{ base: "black", sm: "block" }}
          href="/kit-solar"
          isInternalPage
        >
          <S.Button
            size="sm"
            width={{ base: "170px", sm: "250px" }}
            fontSize={{ base: "12px", sm: "16px" }}
          >
            Adquira seu Kit Solar
          </S.Button>
        </Link>
      </Flex>
    </Flex>
  );
};

export default HireNowHideableButton;
