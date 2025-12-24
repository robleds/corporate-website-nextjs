import { isValidEmail } from "@brazilian-utils/brazilian-utils";

import { Flex, Text } from "@chakra-ui/react";

import Input from "components/Input";
import Link from "components/Link";

import SendButton from "./components/SendButton";

import useSubscribeNewsletterForm from "./hooks/useSubscribeNewsletterForm";

const SubscribeNewsletterForm = () => {
  const { isSubmitting, onSubmit, register } = useSubscribeNewsletterForm();

  return (
    <Flex flexDirection="column" gap="15px">
      <Text
        color="gray"
        whiteSpace="pre-line"
        textTransform="uppercase"
        fontWeight={300}
        fontSize={{
          base: "20px",
          xs: "30px",
          sm: "20px",
          md: "30px",
        }}
      >
        Fique por dentro das {"\n"}
        <strong>nossas novidades:</strong>
      </Text>

      <form id="GTM-newsletter-form-home" onSubmit={onSubmit}>
        <Flex gap="10px" flexDirection="column" alignItems="flex-start">
          <Input
            variant="filled"
            borderRadius="full"
            placeholder="Digite seu email"
            _placeholder={{ color: "gray" }}
            rightElement={{
              children: <SendButton isLoading={isSubmitting} />,
              w: "80px",
            }}
            {...register("email", {
              required: true,
              validate: (val) => isValidEmail(val),
            })}
          />
          <Flex as="span">
            <Text fontSize={13}>
              Utilizaremos o seu e-mail para lhe enviar comunicações. Para
              entender sobre o uso e tratamento de seus dados pessoais pelo
              Grupo SOL Copérnico, acesse o nosso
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
      </form>
    </Flex>
  );
};

export default SubscribeNewsletterForm;
