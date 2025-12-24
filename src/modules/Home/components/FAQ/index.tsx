import { useMemo } from "react";

import { Flex, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Link from "components/Link";

import QuestionAndResponseCollapsible from "./components/QuestionAndResponseCollapsible";

const FAQ = () => {
  const PortabilityResponse = useMemo(
    () => (
      <>
        É muito simples. Basta seguir o passo a passo indicado{" "}
        <Link
          isInternalPage
          href="/adesao"
          display="initial"
          textDecor="revert"
        >
          nesse link
        </Link>
        , começando pela aceitação da proposta comercial. Depois, você poderá
        assinar digitalmente o Contrato de Locação de Cotas e Adesão ao
        Condomínio da Usina. Você será instruído a nos enviar a sua documentação
        e/ou a de sua empresa, a qual será analisada pela SOL Copérnico no prazo
        de 3 dias, e, estando tudo em boa ordem, você terá efetivada a locação
        das cotas da usina.
      </>
    ),
    []
  );

  return (
    <Flex
      id="faq"
      gap="60px"
      color="gray"
      direction="column"
      mt="-50px"
      mb="10px"
      pt={{ base: "90px", sm: "80px" }}
      mx={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Flex flexDirection="column">
        <Text
          fontSize={{ base: "25px", md: "40px", lg: "50px" }}
          textTransform="uppercase"
          fontWeight={300}
        >
          Tem dúvidas sobre <strong>energia solar?</strong>
        </Text>

        <Text fontSize="17px">Aqui a gente esclarece</Text>
      </Flex>

      <Flex gap="30px" flexDirection="column" alignItems="flex-start">
        <QuestionAndResponseCollapsible
          question="Quem pode aderir à Portabilidade?"
          response="Qualquer pessoa física, empresa ou estabelecimento comercial regularmente inscrito na Receita Federal do Brasil (ou seja, com CNPJ) pode aderir à geração compartilhada (portabilidade) da SOL Copérnico. Se a conta de energia elétrica do seu negócio estiver cadastrada em seu CPF, você também poderá se cadastrar.
          Sujeito à análise de crédito e de perfil de consumo."
        />

        <QuestionAndResponseCollapsible
          question="Preciso fazer algum investimento?"
          response="Não. Na geração compartilhada (portabilidade) da SOL Copérnico você não precisa fazer nenhum investimento, nenhuma obra, e nem precisa se preocupar com processos jurídicos ou administrativos. Tudo fica sob nossa responsabilidade. Informaremos quando a usina solar de que você participará entrar em operação, e cuidaremos de tudo até lá. A partir do início da operação da usina, você receberá a medição mensal da energia gerada."
        />

        <QuestionAndResponseCollapsible
          question="E como funciona o fornecimento de energia à noite, quando não tem sol?"
          response="A distribuidora deve fornecer energia elétrica independentemente do horário do consumo. Ela vai contabilizar o total de energia consumido e gerado dentro de um mês para efeito da compensação."
        />

        <QuestionAndResponseCollapsible
          question="Como faço para locar as cotas das usinas (portabilidade)?"
          response={PortabilityResponse}
        />

        <Link
          id="GTM-whatsapp-FAQ-home"
          isExternal
          isButtonAsChildren
          href="https://api.whatsapp.com/send?phone=551131360251&text=Ol%C3%A1,%20quero%20falar%20com%20a%20SOL!"
        >
          <Button
            borderWidth="2px"
            borderStyle="solid"
            borderColor="primary"
            color="#E0A463"
            borderRadius="full"
          >
            TIRE TODAS AS DÚVIDAS
          </Button>
        </Link>
      </Flex>
    </Flex>
  );
};

export default FAQ;
