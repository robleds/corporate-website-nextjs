import { useMemo } from "react";
import { useFormContext } from "react-hook-form";

import {
  formatCurrency as formatCurrency,
  getOnlyNumbersOfCurrency,
} from "utils/formatters";
import maskToInput from "utils/maskToInput";

import { Flex, Text, useBoolean } from "@chakra-ui/react";

import Icon from "components/Icon";
import InputMask from "components/InputMask";
import Link from "components/Link";

import useSavings from "hooks/useSavings";

import UCExampleModal from "./components/UCExampleModal";

import CommonStepsProps from "../../../@types/commonStepsProps";
import StepsInput from "../../StepsInput";

interface SecondStepProps extends CommonStepsProps {
  isLegalPerson: boolean;
}

const SecondStep = ({ isLegalPerson }: SecondStepProps) => {
  const { register, formState, setValue, watch } = useFormContext();

  const [isOpen, toggleModal] = useBoolean();

  const billingValue = watch("electricityBill");

  const { getSavingAmount } = useSavings({
    electricityBillValue: getOnlyNumbersOfCurrency(billingValue),
  });

  const UCLabel = useMemo(
    () => (
      <Flex justify="space-between" align="center">
        <Text>Unidade consumidora</Text>

        <Icon
          as="BsExclamationCircleFill"
          cursor="pointer"
          onClick={toggleModal.on}
        />
      </Flex>
    ),
    []
  );

  return (
    <>
      <Flex direction="column" gap={{ base: "40px", xs: "30px" }}>
        {/* TODO: ACHO QUE DA PARA COMPONETIZAR ESTE Text (HÁ EM VÁRIOS STEPS) */}
        <Text
          textTransform="uppercase"
          color="white"
          fontSize={{ base: "25px", xs: "30px", sm: "35px", md: "45px" }}
        >
          Quanto {`${isLegalPerson ? "sua empresa" : "você"}`}{" "}
          <strong>gasta?</strong>
        </Text>

        <Flex
          gap="30px"
          wrap={{ base: "unset", sm: "wrap" }}
          direction={{ base: "column", sm: "row" }}
        >
          <InputMask
            getMask={maskToInput.currencyMask}
            setValue={setValue}
            {...register("electricityBill")}
          >
            <StepsInput
              wrapperProps={{ flex: { sm: "100%", md: "1" } }}
              label="Valor da sua conta atual"
              isInvalid={!!formState.errors.electricityBill}
            />
          </InputMask>

          <StepsInput
            wrapperProps={{ flex: { sm: "40%", md: "1" } }}
            type="number"
            label={UCLabel}
            isInvalid={!!formState.errors.uc}
            {...register("uc")}
          />

          <InputMask
            setValue={setValue}
            getMask={() => "99999-999"}
            {...register(
              isLegalPerson ? "company.address.zipCode" : "address.zipCode"
            )}
          >
            <StepsInput
              wrapperProps={{ flex: { sm: "40%", md: "1" } }}
              label="CEP"
              placeholder="99999-999"
              isInvalid={
                isLegalPerson
                  ? !!formState.errors.company?.address?.zipCode
                  : !!formState.errors.address?.zipCode
              }
            />
          </InputMask>
        </Flex>

        <Flex flex="1" direction="column" gap="10px">
          <Text
            textTransform="uppercase"
            color="white"
            fontSize={{ base: "25px", md: "30px" }}
          >
            Veja sua <strong>economia:</strong>
          </Text>

          <Text
            color="white"
            fontSize={{ base: "30px", xs: "35px", md: "40px" }}
            textTransform="uppercase"
          >
            <Text as="span" color="#d68233" fontWeight="bold">
              {formatCurrency(getSavingAmount())}
            </Text>{" "}
            Em 12 meses
          </Text>

          <Text color="white" fontSize={{ base: "14px", xs: "16px" }}>
            Imunidade à bandeira +{" "}
            <Text as="span" color="#d68233">
              15% de desconto
            </Text>{" "}
            na tarifa de energia com 1 mês para a aviso de desligamento.
          </Text>

          <Flex as="span" w={{ base: "250px", sm: "800px" }}>
            <Text fontSize={13} color="white">
              Utilizaremos os seus dados pessoais para possibilitar a simulação
              da expectativa de economia na hipótese de contratação dos nossos
              produtos e/ou serviços. Para entender sobre o uso e tratamento de
              seus dados pessoais pelo Grupo SOL Copérnico, acesse o nosso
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
      </Flex>

      <UCExampleModal isOpen={isOpen} onClose={toggleModal.off} />
    </>
  );
};

export default SecondStep;
