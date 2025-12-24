import { isValidEmail } from "@brazilian-utils/brazilian-utils";

import { Box, Flex, Text } from "@chakra-ui/react";

import Button from "components/Button";
import InputMask from "components/InputMask";
import Link from "components/Link";

import useFormToContact from "./hooks/useFormToContact";

import * as S from "./styles";

const FormToContact = () => {
  const { errors, isSubmitting, register, setValue, submitMessage } =
    useFormToContact();

  return (
    <form onSubmit={submitMessage}>
      <Flex flexDirection="column" gap="12px">
        <S.Input
          size="sm"
          placeholder="NOME"
          isInvalid={!!errors.name}
          {...register("name", { required: true })}
        />

        <S.Input
          size="sm"
          placeholder="E-MAIL"
          isInvalid={!!errors.email}
          {...register("email", {
            required: true,
            validate: (val) => isValidEmail(val),
          })}
        />
        <InputMask
          setValue={setValue}
          getMask={() => "(99) 99999-9999"}
          {...register("phone")}
        >
          <S.Input size="sm" placeholder="TELEFONE" />
        </InputMask>

        <S.Input
          size="sm"
          placeholder="ASSUNTO"
          isInvalid={!!errors.subject}
          {...register("subject", { required: true })}
        />

        {/* envolvi ele por uma Box pois ele cria um lt-mirror que zoa o layout */}
        <Box>
          <S.TextArea
            size="sm"
            placeholder="MENSAGEM"
            resize="none"
            isInvalid={!!errors.message}
            {...register("message", { required: true })}
          />
        </Box>

        <Flex as="span" w={{ base: "250px", sm: "680px" }}>
          <Text fontSize={13} color="white">
            Utilizaremos os seus dados pessoais para possibilitar a simulação da
            expectativa de economia na hipótese de contratação dos nossos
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

        <Button
          isLoading={isSubmitting}
          type="submit"
          w="150px"
          ml="auto"
          bgColor="primary"
          borderRadius="full"
          border="1px"
          color="gray"
          fontWeight={700}
          textTransform="uppercase"
        >
          Enviar
        </Button>
      </Flex>
    </form>
  );
};

export default FormToContact;
