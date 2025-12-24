import { formatCurrency } from "utils/formatters";

import { Flex, Text, useBreakpointValue } from "@chakra-ui/react";

import Icon from "components/Icon";
import Image from "components/Image";

import useSavings, { UseSavingsProps } from "hooks/useSavings";

type SavingsProps = UseSavingsProps;

const Savings = ({ electricityBillValue }: SavingsProps) => {
  const { getSavingAmount, getCO2Saving, getTreeSaving } = useSavings({
    electricityBillValue,
  });

  const savingValueTextFontSize = useBreakpointValue({
    base: "20px",
    xs: "30px",
    sm: "25px",
    lg: "40px",
  });

  return (
    <Flex
      flexWrap="wrap"
      justifyContent="space-between"
      gap={{ base: "10px", xs: "20px", sm: "unset" }}
    >
      <Flex width={{ base: "100%", sm: "unset" }} flexDirection="column">
        <Text color="gray" fontSize="15px" fontStyle="italic">
          Economia em 12 meses:
        </Text>

        <Text
          color="#d68233"
          fontWeight="bold"
          fontSize={savingValueTextFontSize}
        >
          {formatCurrency(getSavingAmount())}
        </Text>
      </Flex>

      <Flex flexDirection="column">
        <Text color="gray" fontSize="15px" fontStyle="italic">
          Menos de:
        </Text>

        <Text
          color="#d68233"
          fontWeight="bold"
          fontSize={savingValueTextFontSize}
        >
          {getCO2Saving().toLocaleString("pt-BR")}
        </Text>

        <Text color="gray" fontSize="15px" fontStyle="italic">
          Kg de CO2
        </Text>
      </Flex>

      <Text alignSelf="center" color="gray" fontStyle="italic">
        OU
      </Text>

      <Flex flexDirection="column">
        <Flex align="center" gap="15px">
          <Text
            color="#d68233"
            fontWeight="bold"
            fontSize={savingValueTextFontSize}
          >
            {getTreeSaving()}
          </Text>

          <Image
            w="50px"
            h="50px"
            objectFit="contain"
            alt="árvore"
            src="/assets/images/icons/tree.png"
          />
        </Flex>

        <Text color="gray" fontSize="15px" fontStyle="italic">
          plantada(s)
        </Text>
      </Flex>
    </Flex>
  );
};

export default Savings;
