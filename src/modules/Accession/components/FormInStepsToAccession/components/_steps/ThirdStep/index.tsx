import { useFormContext } from "react-hook-form";

import { getCities, getStates } from "@brazilian-utils/brazilian-utils";
import { CivilStatus } from "services/api/modules/users/usersTypes";
import { NATIONALITIES } from "utils/consts";

import { Flex, Grid, GridItem, Text } from "@chakra-ui/react";

import InputMask from "components/InputMask";

import useThirdStep from "./hooks/useThirdStep";

import CommonStepsProps from "../../../@types/commonStepsProps";
import StepsInput from "../../StepsInput";
import StepsSelect from "../../StepsSelect";

interface ThirdStepProps extends CommonStepsProps {
  isLegalPerson: boolean;
}

const FORM_GRID_AREAS = {
  base: `
'email email'
'cpf rg'
'nationality maritalStatus'
'occupation occupation'
'cep cep'
'state state'
'city city'
'address address'
'province province'
'number complement'`,
  xs: `
'email email email email email email'
'cpf cpf cpf rg rg rg'
'maritalStatus maritalStatus maritalStatus nationality nationality nationality'
'occupation occupation occupation occupation occupation occupation'
'cep cep cep state city city'
'address address address province province province'
'number number number complement complement complement'`,
  md: `
  'email email email email cpf cpf'
  'rg rg nationality maritalStatus maritalStatus occupation'
'cep cep cep state city city'
'address address province number complement complement'
`,
};

const CIVIL_STATUS: CivilStatus[] = [
  "Casado(a)",
  "Divorciado(a)",
  "Separado(a)",
  "Solteiro(a)",
  "Viuvo(a)",
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ThirdStep = ({ isLegalPerson }: ThirdStepProps) => {
  useThirdStep();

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

  const civilStatusOptions = CIVIL_STATUS.map((civilStatus) => ({
    value: civilStatus,
    label: civilStatus,
  }));

  const nationalities = Object.values(NATIONALITIES).map((nationality) => ({
    value: nationality,
    label: nationality,
  }));

  return (
    <Flex gap="40px" direction="column" justify="space-between" maxW="850px">
      <Text
        textTransform="uppercase"
        color="white"
        fontSize={{ base: "25px", xs: "30px", sm: "35px", lg: "45px" }}
      >
        {isLegalPerson ? (
          <>
            Dados do <strong>Representante Legal</strong>
          </>
        ) : (
          <>
            É só preencher para <strong>economizar</strong>
          </>
        )}
      </Text>

      <Grid gap="15px" templateAreas={FORM_GRID_AREAS}>
        <GridItem area="email">
          <StepsInput
            disabled
            label="Email"
            placeholder="exemplo@gmail.com"
            isInvalid={!!errors.email}
            {...register("email")}
          />
        </GridItem>

        <GridItem area="cpf">
          <InputMask
            setValue={setValue}
            getMask={() => "999.999.999-99"}
            {...register("cpf")}
          >
            <StepsInput
              label="CPF"
              placeholder="999.999.999-99"
              isInvalid={!!errors.cpf}
            />
          </InputMask>
        </GridItem>

        <GridItem area="rg">
          <InputMask
            setValue={setValue}
            getMask={() => "99.999.999-9"}
            {...register("rg")}
          >
            <StepsInput
              label="RG"
              placeholder="99.999.999-9"
              isInvalid={!!errors.rg}
            />
          </InputMask>
        </GridItem>

        <GridItem area="nationality">
          <StepsSelect
            label="Nacionalidade"
            options={nationalities}
            {...register("nationality")}
          />
        </GridItem>

        <GridItem area="maritalStatus">
          <StepsSelect
            label="Estado civil"
            options={civilStatusOptions}
            {...register("civilStatus")}
          />
        </GridItem>

        <GridItem area="occupation">
          <StepsInput
            label="Ocupação"
            isInvalid={!!errors.occupation}
            {...register("occupation")}
          />
        </GridItem>

        <GridItem area="address">
          <StepsInput
            label="Endereço"
            isInvalid={!!errors.address?.street}
            {...register("address.street")}
          />
        </GridItem>

        <GridItem area="state">
          <StepsSelect
            disabled={!isLegalPerson}
            label="Estado"
            placeholder="..."
            options={statesOptions}
            isInvalid={!!errors.address?.state}
            {...register("address.state")}
          />
        </GridItem>

        <GridItem area="city">
          <StepsSelect
            disabled={!isLegalPerson}
            label="Cidade"
            placeholder="..."
            options={citiesOptions}
            isInvalid={!!errors.address?.city}
            {...register("address.city")}
          />
        </GridItem>

        <GridItem area="cep">
          <InputMask
            disabled={!isLegalPerson}
            setValue={setValue}
            getMask={() => "99999-999"}
            {...register("address.zipCode")}
          >
            <StepsInput
              label="CEP"
              placeholder="99999-999"
              isInvalid={!!errors.address?.zipCode}
            />
          </InputMask>
        </GridItem>

        <GridItem area="province">
          <StepsInput
            label="Bairro"
            isInvalid={!!errors.address?.province}
            {...register("address.province")}
          />
        </GridItem>

        <GridItem area="number">
          <StepsInput
            label="Número"
            isInvalid={!!errors.address?.number}
            {...register("address.number")}
          />
        </GridItem>

        <GridItem area="complement">
          <StepsInput
            label="Complemento"
            isInvalid={!!errors.address?.complement}
            {...register("address.complement")}
          />
        </GridItem>
      </Grid>
    </Flex>
  );
};

export default ThirdStep;
