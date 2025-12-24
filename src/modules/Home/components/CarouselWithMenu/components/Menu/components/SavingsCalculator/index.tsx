import { useState } from "react";

import { formatCurrency } from "utils/formatters";

import { CloseButton, Flex, Text, useBreakpointValue } from "@chakra-ui/react";

import Button from "components/Button";
import Link from "components/Link";

import CalculatorTitle from "./components/CalculatorTitle";
import Savings from "./components/Savings";
import Slider from "./components/Slider";

interface SavingsCalculatorProps {
  onClose: () => void;
}

const SavingsCalculator = ({ onClose }: SavingsCalculatorProps) => {
  const [sliderValue, setSliderValue] = useState(1000);

  const hireNowButtonSize = useBreakpointValue({ md: "md", lg: "lg" });

  return (
    <Flex
      borderRadius="30px"
      flexDirection="column"
      backgroundColor="#fffffff4"
      padding={{ base: "4px", xs: "10px" }}
      width={{ base: "100vw", xs: "77vw", sm: "83vw", md: "59vw", lg: "790px" }}
    >
      <Flex
        padding={{ base: "20px 0px 0px 20px", sm: "unset" }}
        justifyContent={{ base: "space-between", sm: "flex-end" }}
      >
        <CalculatorTitle display={{ base: "flex", sm: "none" }} />

        <CloseButton color="gray" onClick={onClose} _focus={{}} />
      </Flex>

      <Flex flexDirection="column" padding="20px" gap="20px">
        <Flex justifyContent={{ base: "flex-end", sm: "space-between" }}>
          <CalculatorTitle display={{ base: "none", sm: "flex" }} />

          <Text fontSize="20px" fontWeight="bold" color="gray">
            {formatCurrency(sliderValue)}
          </Text>
        </Flex>

        <Slider value={sliderValue} onChange={setSliderValue} />

        <Savings electricityBillValue={sliderValue} />

        {/* TODO: AJUSTAR PARA QUANDO FOR SOLID ELE JÁ VIR COM COR primary COMO DEFAULT (ALGO NO THEME ZUOU ISSO) */}

        <Flex justifyContent="center">
          <Link href="/adesao" isButtonAsChildren isInternalPage>
            <Button
              color="gray"
              height="60px"
              borderRadius="50px"
              size={hireNowButtonSize}
              textTransform="uppercase"
              backgroundColor="#d68233"
              fontWeight={700}
            >
              Contratar Agora
            </Button>
          </Link>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default SavingsCalculator;
