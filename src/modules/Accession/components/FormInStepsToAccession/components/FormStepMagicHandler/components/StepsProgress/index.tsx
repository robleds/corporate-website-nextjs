import { Fragment } from "react";

import { Flex } from "@chakra-ui/react";

import * as S from "./styles";

interface StepsProgressProps {
  totalSteps: number;
  currentStep: number;

  isHideable?: boolean;
}

const StepsProgress = ({
  currentStep,
  totalSteps,
  isHideable,
}: StepsProgressProps) => {
  return (
    <Flex align="center" color="white" display={isHideable ? "none" : "flex"}>
      {Array.from({ length: totalSteps }, (_, idx) => ({
        formattedStepNumber: idx + 1,
        stepNumber: idx,
      })).map(({ formattedStepNumber, stepNumber }) => {
        const isActive = currentStep === stepNumber;
        const hasMoreStepsAfter = formattedStepNumber !== totalSteps;

        return (
          <Fragment key={stepNumber}>
            <S.StepNumber
              color={isActive ? "gray" : "white"}
              bgColor={isActive ? "white" : "transparent"}
            >
              {formattedStepNumber}
            </S.StepNumber>

            {hasMoreStepsAfter && <S.Line />}
          </Fragment>
        );
      })}
    </Flex>
  );
};

export default StepsProgress;
