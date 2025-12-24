import React from "react";

import { Center, Flex } from "@chakra-ui/react";

import StepsProgress from "./components/StepsProgress";

import useFormStepMagicWrapper from "./hooks/useFormStepMagicWrapper";

import * as S from "./styles";

interface FormStepMagicWrapperProps {
  children: React.ReactNode[]; //tinha que dar um jeito de forçar aos filhos desse componente terem as CommonStepsProps
  isSubmitting: boolean;
}

const FormStepMagicWrapper = ({
  children,
  isSubmitting,
}: FormStepMagicWrapperProps) => {
  const onlyChildrenAsComponent = children.filter(
    (child) => !!child
  ) as JSX.Element[];

  const totalChildrens = onlyChildrenAsComponent.length;

  const {
    isLoading,
    currentStep,
    isLastStep,
    isFirstStep,
    handleNextStep,
    handlePrevStep,
  } = useFormStepMagicWrapper({
    totalChildrens: totalChildrens,
    childrensProps: onlyChildrenAsComponent.map((child) => child.props),
  });

  return (
    <Flex direction="column" align="center" gap="30px">
      <StepsProgress
        isHideable={isLastStep || isFirstStep}
        currentStep={currentStep}
        totalSteps={totalChildrens - 1}
      />

      <Flex
        gap="50px"
        direction="column"
        minW={{ base: "80vw", sm: "500px", md: "600px" }}
        borderRadius="20px"
        p={{ base: "20px", sm: "20px 35px", md: "20px 60px" }}
        bgColor="#00000099"
      >
        {onlyChildrenAsComponent[currentStep]}

        <Center gap="15px">
          <S.Button
            isDisabled={isSubmitting || isLoading}
            onClick={handlePrevStep}
            disabled={currentStep === 0}
            _disabled={{ display: "none" }}
          >
            Voltar
          </S.Button>

          <S.Button
            id={`GTM-portabilidade-passo-${currentStep + 1}`}
            isLoading={isLoading}
            onClick={handleNextStep}
            display={isLastStep ? "none" : "block"}
          >
            Continuar
          </S.Button>

          <S.Button
            type="submit"
            isLoading={isSubmitting}
            onClick={handleNextStep}
            display={isLastStep ? "block" : "none"}
            fontSize={{ base: "12px", xs: "16px" }}
          >
            Gerar contrato
          </S.Button>
        </Center>
      </Flex>
    </Flex>
  );
};

export default FormStepMagicWrapper;
