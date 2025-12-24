import { useState } from "react";

import useMockLoading from "hooks/useMockLoading";
import useToast from "hooks/useToast";

import CommonStepsProps from "../../../@types/commonStepsProps";

interface UseFormStepMagicWrapperProps {
  totalChildrens: number;
  childrensProps: Partial<CommonStepsProps>[];
}

const useFormStepMagicWrapper = ({
  totalChildrens,
  childrensProps,
}: UseFormStepMagicWrapperProps) => {
  const toastInfo = useToast({
    status: "info",
    title: "Atenção!",
    description: "Preencha todos os campos obrigatórios!",
  });

  const [currentStep, setCurrentStep] = useState(0);

  const totalSteps = totalChildrens - 1; // -1 para compararmos o total de index e não o tamanho

  const isLastStep = currentStep === totalSteps;

  const handlePrevStep = () => {
    setCurrentStep((prevState) => --prevState);
  };

  const [isLoading, handleNextStep] = useMockLoading(async () => {
    const currentValidateFieldsFunction =
      childrensProps[currentStep].validateFields;

    const currentOnSuccessValidate =
      childrensProps[currentStep].onSuccessValidate;

    if (currentValidateFieldsFunction) {
      const isValidFields = await currentValidateFieldsFunction();

      if (!isValidFields) {
        toastInfo();
        return;
      }
    }

    await currentOnSuccessValidate?.();

    if (isLastStep) return;

    setCurrentStep((prevState) => ++prevState);
  });

  return {
    isLoading,
    currentStep,
    isLastStep,
    handleNextStep,
    handlePrevStep,
    isFirstStep: currentStep === 0,
  };
};

export default useFormStepMagicWrapper;
