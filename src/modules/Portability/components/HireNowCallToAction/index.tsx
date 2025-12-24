import { Flex, ResponsiveValue, Text } from "@chakra-ui/react";

import Icon from "components/Icon";
import Link from "components/Link";

import * as S from "./styles";

interface TitleProps {
  fontSize: ResponsiveValue<string>;
}

interface ButtonsProps {
  fontSize: ResponsiveValue<string>;
}

interface HireNowCallToActionProps {
  titleProps: TitleProps;
  buttonsProps: ButtonsProps;
}

const HireNowCallToAction = ({
  buttonsProps,
  titleProps,
}: HireNowCallToActionProps) => {
  return (
    <Flex
      w="100%"
      gap={{ base: "30px", md: "20px", lg: "30px", xl: "40px" }}
      direction="column"
      align="center"
    >
      <Text {...titleProps} color="gray" fontWeight="bold" textAlign="center">
        Escolha como você quer contratar a sua energia solar:
      </Text>

      <Flex
        direction={{ base: "column", xs: "row" }}
        gap={{ base: "10px", xs: "20px", sm: "30px" }}
        color="gray"
        textTransform="uppercase"
      >
        <Link
          id="GTM-quero-economizar-portabilidade"
          // TODO: TEMOS QUE ARRUMAR A QUESTÃO DO width DESSE COMPONENTE, POIS ATUALMENTE SE FOR PORCENTAGEM TEMOS QUE PASSAR DUAS VEZES
          isButtonAsChildren
          isInternalPage
          href="/adesao"
        >
          <S.Button {...buttonsProps} width="100%" size="lg">
            QUERO ECONOMIZAR
          </S.Button>
        </Link>

        <Link
          id="GTM-whatsapp-portabilidade"
          isExternal
          isButtonAsChildren
          href="https://api.whatsapp.com/send?phone=551131360251&text=Ol%C3%A1,%20quero%20falar%20com%20a%20SOL!"
        >
          <S.Button
            {...buttonsProps}
            size="lg"
            leftIcon={<Icon as="BsWhatsapp" />}
          >
            QUERO FALAR COM A SOL
          </S.Button>
        </Link>
      </Flex>
    </Flex>
  );
};

export default HireNowCallToAction;
