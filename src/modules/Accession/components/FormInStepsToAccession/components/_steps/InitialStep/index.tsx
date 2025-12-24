import { useFormContext } from "react-hook-form";

import { isValidPhone } from "@brazilian-utils/brazilian-utils";

import { Flex, Text } from "@chakra-ui/react";

import InputMask from "components/InputMask";
import Link from "components/Link";

import ButtonWithLabel from "./components/ButtonWithLabel";

import * as S from "./styles";

import CommonStepsProps from "../../../@types/commonStepsProps";
import { EnergyTo } from "../../../hooks/useFormInStepsToAccession";
import StepsInput from "../../StepsInput";

type InitialStepProps = CommonStepsProps;

const FILTER_PRIMARY_COLOR =
  "brightness(0) saturate(100%) invert(96%) sepia(8%) saturate(6778%) hue-rotate(322deg) brightness(111%) contrast(87%)";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const InitialStep = (_: InitialStepProps) => {
  const { register, setValue, watch, formState } = useFormContext();

  const handleSetPersonType = (buttonId: string) =>
    setValue("energyTo", buttonId);

  const energyToValue = watch("energyTo");

  const isEnergyTo = (value: EnergyTo) => value === energyToValue;

  return (
    <Flex direction="column" gap="20px">
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify="space-between"
        gap="20px"
      >
        <StepsInput
          label="Qual o seu nome?"
          placeholder="Nome completo"
          isInvalid={!!formState.errors.name}
          {...register("name")}
        />

        <StepsInput
          label="Qual o seu Email?"
          placeholder="exemplo@gmail.com"
          isInvalid={!!formState.errors.email}
          {...register("email")}
        />
        <InputMask
          setValue={setValue}
          getMask={() => "(99) 99999-9999"}
          {...register("phone", {
            required: true,
            validate: (val) => isValidPhone(val),
          })}
        >
          <StepsInput
            label="Telefone"
            placeholder="(99) 99999-9999"
            isInvalid={!!formState.errors.phone}
          />
        </InputMask>
      </Flex>
      <Text
        color="white"
        fontSize={{ base: "18px", xs: "25px" }}
        mt={{ base: "10px", xs: "unset" }}
      >
        Quer energia solar para:
      </Text>
      <Flex
        direction={{ base: "column", xs: "row" }}
        justify="space-between"
        gap={{ base: "20px", xs: "50px" }}
      >
        <input type="hidden" {...register("energyTo")} />

        <ButtonWithLabel
          id="RESIDENCIA"
          label="Sua residência"
          onClick={handleSetPersonType}
          isSelected={isEnergyTo("RESIDENCIA")}
        >
          <S.ImageButton
            alt="ícone de residencia"
            src="/assets/images/icons/house-2.svg"
            filter={isEnergyTo("RESIDENCIA") ? FILTER_PRIMARY_COLOR : "none"}
          />
        </ButtonWithLabel>

        <ButtonWithLabel
          id="COMERCIO"
          label="Seu comércio"
          onClick={handleSetPersonType}
          isSelected={isEnergyTo("COMERCIO")}
        >
          <S.ImageButton
            alt="ícone de comércio"
            src="/assets/images/icons/business-3.svg"
            filter={isEnergyTo("COMERCIO") ? FILTER_PRIMARY_COLOR : "none"}
          />
        </ButtonWithLabel>

        <ButtonWithLabel
          id="INDUSTRIA"
          label="Sua indústria"
          onClick={handleSetPersonType}
          isSelected={isEnergyTo("INDUSTRIA")}
        >
          <S.ImageButton
            alt="ícone de indpustria"
            src="/assets/images/icons/company-2.svg"
            filter={isEnergyTo("INDUSTRIA") ? FILTER_PRIMARY_COLOR : "none"}
          />
        </ButtonWithLabel>
      </Flex>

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

export default InitialStep;
