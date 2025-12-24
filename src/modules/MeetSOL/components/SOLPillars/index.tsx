import { Box, Flex, Text } from "@chakra-ui/react";

import ElementalCard, { ElementalCardProps } from "./components/ElementalCard";
import Title from "./components/Title";

const ELEMENTAL_CARDS: ElementalCardProps[] = [
  {
    type: "WATER",
    title: "Sustentabilidade",
    description: (
      <Text>
        O Brasil sofre constantemente <strong>crises energéticas,</strong> isso
        impacta negativamente o meio ambiente e os diversos setores da nossa
        economia. Mas estamos aqui para virar o jogo. De todos os recursos
        renováveis, a luz do Sol é uma fonte de energia constante, previsível e
        inesgotável.
      </Text>
    ),
  },
  {
    type: "EARTH",
    title: "Brasilidade",
    description: (
      <Text>
        Temos em nosso DNA a brasilidade de{" "}
        <strong>uma empresa 100% nacional.</strong> Atendemos com flexibilidade
        e custos acessíveis para colocar energia limpa nos lares das nossas
        famílias e empresas.
      </Text>
    ),
  },
  {
    type: "FIRE",
    title: "Economia & credibilidade",
    description: (
      <Text>
        Energia boa é aquela que{" "}
        <strong>
          reduz sua conta de energia e também os impactos ambientais.
        </strong>{" "}
        O avanço tecnológico no setor tem contribuído para a redução dos custos
        de fabricação dos componentes, gerando diminuição na conta de energia.
      </Text>
    ),
  },
  {
    type: "AIR",
    title: "Energia segura",
    description: (
      <Text>
        Nosso respeito ao meio ambiente começa pelo ar. Por isso, nossa produção
        de energia solar{" "}
        <strong>não emite gases em nenhuma de suas fases.</strong> Estima-se,
        que em 25 anos, o uso da energia solar impedirá que mais de 100
        toneladas de CO2 sejam lançadas na atmosfera.
      </Text>
    ),
  },
];

const SOLPillars = () => {
  return (
    <Flex flex="1" direction="column" gap="50px">
      <Title />

      <Flex gap="35px" direction={{ base: "column", sm: "row" }} wrap="wrap">
        {ELEMENTAL_CARDS.map((props, idx) => (
          <Box key={idx} flex={{ base: "1", sm: "40%" }}>
            <ElementalCard {...props} />
          </Box>
        ))}
      </Flex>
    </Flex>
  );
};

export default SOLPillars;
