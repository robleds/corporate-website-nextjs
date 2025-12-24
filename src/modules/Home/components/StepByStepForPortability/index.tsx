import { Center, Flex } from "@chakra-ui/react";

import Step, { StepProps } from "./components/Step";
import Title from "./components/Title";

const STEPS_FOR_PORTABILITY: Omit<StepProps, "stepNumber">[] = [
  {
    title: "Inteligente",
    stepBackgroundSrc: "/assets/images/shapes/path-1-with-points.png",
    description: (
      <>
        Você contrata cotas de energia das <strong>usinas SOL</strong> para o
        seu consumo mensal.
      </>
    ),
  },
  {
    title: "Simples",
    stepBackgroundSrc: "/assets/images/shapes/path-2-with-points.png",
    description:
      "Sem investimentos, sem obras e sem burocracias você muda a sua energia para solar.",
  },
  {
    title: "Rápido",
    stepBackgroundSrc: "/assets/images/shapes/path-3-with-points.png",
    description: "Tudo através de um processo 100% online.",
  },
];

const StepByStepForPortability = () => {
  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      gap={{ base: "30px", lg: "60px" }}
      borderRadius="30px"
      bgSize="cover"
      bgImage="/assets/images/others/tree-leaves.png"
      bgPos={{
        base: "bottom",
        lg: "center 550px",
        xl: "center 650px",
      }}
      p={{
        base: "30px 50px",
        md: "50px 50px",
        lg: "100px 30px",
        xl: "100px 60px",
      }}
      mx={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
      sx={{
        "@media screen and (max-width: 700px)": {
          backgroundPosition: "left",
        },
      }}
    >
      <Center>
        <Title />
      </Center>

      <Flex
        flex="1"
        justify="space-between"
        gap={{ base: "40px", lg: "20px", xl: "30px" }}
        sx={{
          "@media screen and (max-width: 700px)": {
            alignItems: "center",
            flexDirection: "column",
          },
        }}
      >
        {STEPS_FOR_PORTABILITY.map((stepProps, idx) => (
          <Step key={idx} stepNumber={idx + 1} {...stepProps} />
        ))}
      </Flex>
    </Flex>
  );
};

export default StepByStepForPortability;
