import { useFormContext } from "react-hook-form";

import { getCities, getStates } from "@brazilian-utils/brazilian-utils";

import { Flex, Grid, GridItem, Text } from "@chakra-ui/react";

import InputMask from "components/InputMask";

import useCompanyStep from "./hooks/useCompanyStep";

import CommonStepsProps from "../../../@types/commonStepsProps";
import StepsInput from "../../StepsInput";
import StepsSelect from "../../StepsSelect";

type CompanyStepProps = CommonStepsProps;

const FORM_GRID_AREAS = {
  base: `
'tel tel'
'email email'
'cnpj cnpj'
'fantasyName fantasyName'
'cep cep'
'state state'
'city city'
'address address'
'province province'
'number complement'`,
  xs: `
'tel tel tel email email email'
'cnpj cnpj cnpj fantasyName fantasyName fantasyName'
'cep cep cep state city city'
'address address address province province province'
'number number number complement complement complement'`,
  md: `
'tel tel tel email email email'
'cnpj cnpj cnpj fantasyName fantasyName fantasyName'
'cep cep cep state city city'
'address address province number complement complement'
`,
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const CompanyStep = (_: CompanyStepProps) => {
  useCompanyStep();

  const {
    watch,
    register,
    setValue,
    formState: { errors },
  } = useFormContext();

  const selectedState = watch("state");

  const statesOptions = getStates().map((state) => ({
    value: state.code,
    label: state.code,
  }));

  const citiesOptions = getCities(selectedState).map((city) => ({
    value: city,
    label: city,
  }));

  return (
    <Flex gap="40px" direction="column" justify="space-between" maxW="850px">
      <Text
        textTransform="uppercase"
        color="white"
        fontSize={{ base: "25px", xs: "30px", sm: "35px", lg: "45px" }}
      >
        Conte mais <strong>de sua empresa</strong>
      </Text>

      <Grid gap="15px" templateAreas={FORM_GRID_AREAS}>
        <GridItem area="tel">
          <InputMask
            setValue={setValue}
            getMask={() => "(99) 99999-9999"}
            {...register("company.phone")}
          >
            <StepsInput
              label="Telefone"
              placeholder="(99) 99999-9999"
              isInvalid={!!errors.company?.phone}
            />
          </InputMask>
        </GridItem>

        <GridItem area="email">
          <StepsInput
            label="Email"
            placeholder="exemplo@gmail.com"
            isInvalid={!!errors.company?.email}
            {...register("company.email")}
          />
        </GridItem>

        <GridItem area="cnpj">
          <InputMask
            setValue={setValue}
            getMask={() => "99.999.999/9999-99"}
            {...register("company.CNPJ")}
          >
            <StepsInput
              label="CNPJ"
              placeholder="99.999.999/9999-99"
              isInvalid={!!errors.company?.CNPJ}
            />
          </InputMask>
        </GridItem>

        <GridItem area="fantasyName">
          <StepsInput
            label="Nome Fantasia"
            isInvalid={!!errors.company?.name}
            {...register("company.name")}
          />
        </GridItem>

        <GridItem area="address">
          <StepsInput
            label="Endereço"
            isInvalid={!!errors.company?.address?.street}
            {...register("company.address.street")}
          />
        </GridItem>

        <GridItem area="cep">
          <InputMask
            disabled
            setValue={setValue}
            getMask={() => "99999-999"}
            {...register("company.address.zipCode")}
          >
            <StepsInput
              label="CEP"
              placeholder="99999-999"
              isInvalid={!!errors.company?.address?.zipCode}
            />
          </InputMask>
        </GridItem>

        <GridItem area="state">
          <StepsSelect
            disabled
            label="Estado"
            placeholder="..."
            options={statesOptions}
            isInvalid={!!errors.company?.address?.state}
            {...register("company.address.state")}
          />
        </GridItem>

        <GridItem area="city">
          <StepsSelect
            disabled
            label="Cidade"
            placeholder="..."
            options={citiesOptions}
            isInvalid={!!errors.company?.address?.city}
            {...register("company.address.city")}
          />
        </GridItem>

        <GridItem area="province">
          <StepsInput
            label="Bairro"
            isInvalid={!!errors.company?.address?.province}
            {...register("company.address.province")}
          />
        </GridItem>

        <GridItem area="number">
          <StepsInput
            label="Número"
            isInvalid={!!errors.company?.address?.number}
            {...register("company.address.number")}
          />
        </GridItem>

        <GridItem area="complement">
          <StepsInput
            label="Complemento"
            isInvalid={!!errors.company?.address?.complement}
            {...register("company.address.complement")}
          />
        </GridItem>
      </Grid>
    </Flex>
  );
};

export default CompanyStep;
