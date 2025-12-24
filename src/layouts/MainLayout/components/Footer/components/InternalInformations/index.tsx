import { Flex, Text } from "@chakra-ui/react";

import Image from "components/Image";
import Link from "components/Link";

// TODO: ACHAR UM NOME MELHOR PARA ESSE COMP.
const InternalInformations = () => {
  return (
    <Flex
      marginY="20px"
      justifyContent="space-between"
      marginX={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Flex flex="1" flexDirection="column">
        <Text fontSize="10px" whiteSpace="pre-line" color="gray">
          A Copérnico Energias Renováveis S/A. (“SOL Copérnico”) é pessoa
          jurídica registrada sob o CNPJ nº 39.439.388/0001-67.
          <br />
          <br />A SOL Copérnico não é uma instituição financeira e não realiza
          operações de crédito diretamente, mas é uma correspondente bancária do
          Safra – Crédito, Financiamento e Investimento S.A. (“Safra”),
          registrada sob o CNPJ nº 39.439.388/0001-67 que, nos termos da
          Resolução nº 3954 da CMN de 24 de fevereiro de 2011, firmaram um
          acordo entre si. Telefone de contato SOL Copérnico: 0800 068 0800
          <br />
          <br />
          Você, como usuário deste site, poderá contatar o Encarregado de Dados,
          nomeado pela SOL Copérnico, sobre qualquer questão relacionada com a
          presente Política de Privacidade, e, informações sobre os dados
          pessoais tratados pela SOL Copérnico, através do e-mail:{" "}
          <Link
            display="inline"
            isExternal
            href="mailto:dadospessoais@copernico.com.br"
          >
            dadospessoais@copernico.com.br
          </Link>
        </Text>
      </Flex>

      <Flex
        alignItems="center"
        justifyContent="flex-end"
        flex={{ base: "0.4", md: "1" }}
        display={{ base: "none", sm: "flex" }}
        sx={{
          "@media screen and (max-width: 690px)": {
            display: "none",
          },
        }}
      >
        <Image
          w={{ sm: "130px" }}
          h={{ sm: "80px" }}
          alt="logo"
          objectFit="contain"
          src="/assets/images/logo/logo-black.png"
        />
      </Flex>
    </Flex>
  );
};

export default InternalInformations;
