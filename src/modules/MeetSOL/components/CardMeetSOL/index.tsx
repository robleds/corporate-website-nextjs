import { Flex } from "@chakra-ui/react";

import YellowDottedLineDivider from "./components/YellowDottedLineDivider";

import * as S from "./styles";

interface CardMeetSOLProps {
  title: React.ReactNode;
}

const CardMeetSOL = ({ title }: CardMeetSOLProps) => {
  return (
    <Flex
      gap="25px"
      direction="column"
      justify="space-evenly"
      w={{ sm: "79%", md: "69%", lg: "55%" }}
      minH="65vh"
      pt="40px"
      pb={{ base: "unset", sm: "40px" }}
      px={{ base: "baseSpacingHorizontalToMainWrappers", sm: "40px" }}
      pos="relative"
      backgroundColor={{ base: "white", sm: "#00000088" }}
      borderRadius="2xl"
      color={{ base: "gray", sm: "white" }}
    >
      {title}

      <YellowDottedLineDivider display={{ base: "none", sm: "flex" }} />

      <S.Text>
        A SOL nasceu com o propósito de levar <strong>ENERGIA SOLAR</strong>{" "}
        sustentável para todo o Brasil, de forma segura, saudável, sem
        burocracias, e com o DNA da brasilidade que só a gente tem.
      </S.Text>

      <S.Text>
        Estamos presentes em todos os estados brasileiros, democratizando a
        energia no Brasil e promovendo a Sustentabilidade na conscientização
        popular.
      </S.Text>

      <S.Text>
        Somos a única empresa que oferece todos os tipos de soluções para a
        geração de energia fotovoltaica, pois acreditamos na importância do
        amplo acesso a esse meio.
      </S.Text>

      <YellowDottedLineDivider display={{ base: "flex", sm: "none" }} />
    </Flex>
  );
};

export default CardMeetSOL;
