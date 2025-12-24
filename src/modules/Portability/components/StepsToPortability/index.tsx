import { Box, Flex } from "@chakra-ui/react";

import Image from "components/Image";

import Step, { StepProps } from "./components/Step";
import Title from "./components/Title";

const STEPS_FOR_PORTABILITY: Omit<StepProps, "stepNumber">[] = [
  {
    stepBackgroundSrc: "/assets/images/shapes/path-1.png",
    title:
      "Você contrata cotas de energia das usinas SOL para o seu consumo mensal.",
    description:
      "Nesse momento você garante que todo mês energia limpa e econômica abasteça a sua propriedade.",
  },
  {
    stepBackgroundSrc: "/assets/images/shapes/path-2.png",
    title:
      "Sem investimentos, sem obras e sem burocracias você muda a sua energia para solar.",
    description:
      "Isso mesmo, como as usinas da SOL estão conectadas ao seu sistema de distribuição atual, nada muda estruturalmente. Então basta dizer SIM e a sua energia passa a ser SOLAR! É bem fácil mesmo.",
  },
  {
    stepBackgroundSrc: "/assets/images/shapes/path-3.png",
    title: "Tudo através de um processo 100% online.",
    description:
      "Experimente a energia solar, a energia boa sem tarifas extras, asteriscos ou contrato de fidelidade.",
  },
];

const StepsToPortability = () => {
  return (
    <Flex direction="column" gap={{ base: "30px", sm: "60px" }}>
      <Flex justify="center">
        <Title />
      </Flex>

      <Flex
        direction={{ base: "column-reverse", sm: "row" }}
        justify={{ sm: "space-between" }}
      >
        <Flex flex={{ sm: "70%", md: "1" }} direction="column" gap="80px">
          {STEPS_FOR_PORTABILITY.map((stepProps, idx) => (
            <Step key={idx} stepNumber={idx + 1} {...stepProps} />
          ))}
        </Flex>

        <Flex
          flex={{ sm: "30%", md: "1" }}
          justify={{ base: "center", sm: "flex-end" }}
        >
          <Box pos="relative">
            <Image
              pos="absolute"
              top="-100px"
              left={{ base: "-100px", sm: "-30px", md: "-130px", xl: "-200px" }}
              w={{ base: "150px", md: "200px", xl: "300px" }}
              h={{ base: "300px", md: "350px", xl: "450px" }}
              objectFit="contain"
              alt="sol"
              src="/assets/images/others/yellow-sun.png"
            />

            <Image
              w={{ base: "150px", md: "200px", xl: "300px" }}
              h={{ base: "300px", md: "350px", xl: "450px" }}
              objectFit="contain"
              alt="interruptor"
              src="/assets/images/others/interruptor-ligado.png"
            />
          </Box>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default StepsToPortability;
