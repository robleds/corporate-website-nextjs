import { isValidEmail, isValidPhone } from "@brazilian-utils/brazilian-utils";

import { Flex, ResponsiveValue, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Image from "components/Image";
import InputMask from "components/InputMask";
import Link from "components/Link";

import useFormToGetSolarKit from "./hooks/useFormToGetSolarKit";

import * as S from "./styles";

interface FormToGetSolarKitProps {
  display?: ResponsiveValue<"none" | "flex">;
}

const FormToGetSolarKit = ({ display }: FormToGetSolarKitProps) => {
  const { errors, setValue, isSubmitting, register, submitSolarKitForm } =
    useFormToGetSolarKit();

  return (
    <Flex
      display={display}
      direction="column"
      p="20px"
      overflow="hidden"
      borderRadius="30px"
      border="1px"
      color="white"
      pos="relative"
    >
      <Text
        textTransform="uppercase"
        fontWeight="bold"
        fontSize={{ sm: "27px", md: "30px", lg: "40px", xl: "45px" }}
      >
        Kit Solar
      </Text>

      <Text
        textTransform="uppercase"
        fontSize={{ md: "19px", lg: "22px", xl: "24px" }}
      >
        AUTOGERAÇÃO E CONSUMO
      </Text>

      <Image
        pos="relative"
        left="-10px"
        transform="rotateZ(-10deg)"
        h="50px"
        w="200px"
        objectFit="unset"
        alt="risco ondulado amarelo"
        src="/assets/images/shapes/yellow-wave.png"
      />

      <Flex flex="1" color="white" flexDirection="column">
        <Text
          whiteSpace="pre"
          textTransform="uppercase"
          fontSize={{ md: "20px", lg: "21px", xl: "23px" }}
        >
          <strong>Insira os seus dados</strong> e<br />
          em breve faremos contato
        </Text>

        <form id="GTM-form-kit-solar" onSubmit={submitSolarKitForm}>
          <Flex marginTop="27px" flexDirection="column" gap="15px">
            <S.Input
              size="sm"
              placeholder="NOME"
              isInvalid={!!errors.name}
              {...register("name", { required: true })}
            />

            <InputMask
              setValue={setValue}
              getMask={() => "(99) 99999-9999"}
              {...register("phone", {
                required: true,
                validate: (val) => isValidPhone(val),
              })}
            >
              <S.Input
                size="sm"
                placeholder="TELEFONE"
                isInvalid={!!errors.phone}
              />
            </InputMask>

            <S.Input
              size="sm"
              placeholder="E-MAIL"
              isInvalid={!!errors.email}
              {...register("email", {
                required: true,
                validate: (val) => isValidEmail(val),
              })}
            />
          </Flex>

          <Flex as="div" mt={4}>
            <Text fontSize={12}>
              Utilizaremos os dados pessoais inseridos acima para entrar em
              contato com você. Para entender sobre o uso e tratamento de seus
              dados pessoais pelo Grupo SOL Copérnico, acesse o nosso
              <Link
                display="unset"
                isInternalPage
                fontWeight="bold"
                href="/politica-privacidade"
                fontSize={12}
                ml={1}
              >
                Aviso de Privacidade.
              </Link>
            </Text>
          </Flex>

          <Flex marginTop="14px" justifyContent="flex-end">
            <Button
              isLoading={isSubmitting}
              type="submit"
              size="lg"
              borderRadius="full"
              textTransform="uppercase"
              bgColor="primary"
              color="gray"
              fontWeight={700}
              fontSize={{ sm: "14px", md: "18px" }}
            >
              Eu quero
            </Button>
          </Flex>
        </form>
      </Flex>
    </Flex>
  );
};

export default FormToGetSolarKit;
