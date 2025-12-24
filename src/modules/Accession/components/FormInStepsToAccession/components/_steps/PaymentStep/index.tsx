import { Checkbox, Flex, Text } from "@chakra-ui/react";

import Image from "components/Image";

import StepsInput from "../../StepsInput";

const PAYMENT_CARDS_IMAGES = [
  {
    w: { base: "37px", xs: "50px" },
    h: { base: "37px", xs: "50px" },
    alt: "elo card logo",
    src: "/assets/images/paymentCards/elo.png",
  },
  {
    w: { base: "37px", xs: "50px" },
    h: { base: "37px", xs: "50px" },
    alt: "american express card logo",
    src: "/assets/images/paymentCards/american-express.png",
  },
  {
    w: { base: "37px", xs: "50px" },
    h: { base: "37px", xs: "50px" },
    alt: "mastercard card logo",
    src: "/assets/images/paymentCards/mastercard.png",
  },
  {
    w: { base: "37px", xs: "50px" },
    h: { base: "37px", xs: "50px" },
    alt: "visa card logo",
    src: "/assets/images/paymentCards/visa.png",
  },
];

const PaymentStep = () => {
  return (
    <Flex direction="column" gap={{ base: "40px", xs: "30px" }} maxW="700px">
      <Text
        textTransform="uppercase"
        color="white"
        fontSize={{ base: "25px", xs: "30px", sm: "35px", lg: "45px" }}
      >
        Forma de <strong>pagamento</strong>
      </Text>

      <Flex
        gap={{ base: "15px", md: "30px" }}
        direction={{ base: "column", md: "row" }}
      >
        <Flex
          gap="15px"
          align="center"
          justify="space-between"
          bgColor="white"
          borderRadius="20px"
          p="10px 40px"
        >
          {PAYMENT_CARDS_IMAGES.map(({ alt, h, src, w }, idx) => (
            <Image
              key={idx}
              w={w}
              h={h}
              src={src}
              alt={alt}
              objectFit="contain"
            />
          ))}
        </Flex>

        <Text color="white">
          Não se preocupe. Você só será cobrado quando receber os primeiros
          créditos de energia na sua conta.
        </Text>
      </Flex>

      <Flex direction="column" gap="20px">
        <Flex gap="10px" direction={{ base: "column", xs: "row" }}>
          <StepsInput label="Nome completo" wrapperProps={{ flex: "63%" }} />

          <StepsInput label="CPF" wrapperProps={{ flex: "33%" }} />
        </Flex>

        <Flex wrap="wrap" gap="10px" align="flex-end">
          <StepsInput
            label="Número do cartão"
            wrapperProps={{ flex: { base: "100%", xs: "50%" } }}
          />

          <StepsInput
            label="CVV"
            wrapperProps={{ flex: { base: "40%", xs: "20%" } }}
          />

          <StepsInput
            label="Validade"
            wrapperProps={{ flex: { base: "40%", xs: "20%" } }}
          />
        </Flex>

        <Checkbox size="lg" color="white">
          Boleto
        </Checkbox>
      </Flex>
    </Flex>
  );
};

export default PaymentStep;
