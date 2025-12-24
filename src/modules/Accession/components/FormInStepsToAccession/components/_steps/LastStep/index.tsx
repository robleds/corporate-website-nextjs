import { useFormContext } from "react-hook-form";

import { formatCurrency, getOnlyNumbersOfCurrency } from "utils/formatters";

import { Flex, Text } from "@chakra-ui/react";

import Checkbox from "components/Checkbox";
import Link from "components/Link";

import useSavings from "hooks/useSavings";

const ORANGE = "#d68233";

const LastStep = () => {
  const { getValues, register } = useFormContext();

  const billingValue = getValues("electricityBill");

  const { getSavingAmount } = useSavings({
    electricityBillValue: getOnlyNumbersOfCurrency(billingValue),
  });

  return (
    <Flex
      direction="column"
      gap={{ base: "30px", md: "20px" }}
      maxW="800px"
      color="white"
    >
      <Text
        textTransform="uppercase"
        fontSize={{ base: "25px", xs: "30px", sm: "35px", lg: "45px" }}
      >
        Resumo da <strong>contratação</strong>
      </Text>

      <Text fontSize={{ base: "16px", md: "18px" }}>
        Você está aderindo ao contrato que dá no mínimo{" "}
        <Text as="span" color={ORANGE}>
          15% de desconto
        </Text>{" "}
        garantido e *podendo chegar até 26% na tarifa da conta de luz da sua
        residência. Isso representa uma economia média de{" "}
        <Text as="span" color={ORANGE}>
          {formatCurrency(getSavingAmount())}
        </Text>{" "}
        em 12 meses.
      </Text>

      <Flex
        direction={{ base: "column", sm: "row" }}
        align="flex-start"
        justify="space-between"
        gap={{ base: "30px", md: "unset" }}
        textTransform="uppercase"
        mt="20px"
      >
        <Flex direction="column">
          <Text>Investimento</Text>

          <Text
            color={ORANGE}
            fontSize={{ base: "75px", sm: "60px", md: "70px" }}
            lineHeight="60px"
            fontWeight="bold"
          >
            Zero
          </Text>
        </Flex>

        <Flex direction="column">
          <Text>Economia de até</Text>

          <Text
            color={ORANGE}
            fontSize={{ base: "75px", sm: "60px", md: "70px" }}
            lineHeight="66px"
            fontWeight="bold"
          >
            26%
          </Text>

          <Text>Na tarifa da conta de luz</Text>
        </Flex>

        <Flex direction="column">
          <Text>Energia</Text>

          <Text
            color={ORANGE}
            fontSize={{ base: "39px", sm: "28px", md: "34px" }}
            whiteSpace="pre-line"
            lineHeight="40px"
            fontWeight="bold"
          >
            Limpa e{"\n"}segura
          </Text>
        </Flex>
      </Flex>

      <Text
        fontSize={{ base: "27px", sm: "25px", md: "30px" }}
        textTransform="uppercase"
      >
        <Text as="span" color={ORANGE}>
          SEM
        </Text>{" "}
        OBRA DE INSTALAÇÃO E{" "}
        <Text as="span" color={ORANGE}>
          SEM
        </Text>{" "}
        TARIFA EXTRA
      </Text>

      <Flex as="span" w={{ base: "250px", sm: "680px" }}>
        <Text fontSize={13} color="white">
          Utilizaremos os seus dados pessoais para possibilitar a simulação da
          expectativa de economia na hipótese de contratação dos nossos produtos
          e/ou serviços. Para entender sobre o uso e tratamento de seus dados
          pessoais pelo Grupo SOL Copérnico, acesse o nosso
          <Link
            display="unset"
            isInternalPage
            fontWeight="bold"
            href="/politica-privacidade"
            fontSize={13}
            ml={1}
          >
            Aviso de Privacidade.
          </Link>
        </Text>
      </Flex>
    </Flex>
  );
};

export default LastStep;
