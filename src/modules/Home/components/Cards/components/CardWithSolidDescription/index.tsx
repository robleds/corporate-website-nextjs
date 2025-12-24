import { Flex, ResponsiveValue, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Link, { LinkProps } from "components/Link";
import RenderIf from "components/RenderIf";

interface CardWithSolidDescriptionProps {
  src: string;
  buttonId: string;
  title: React.ReactNode;
  height: string | ResponsiveValue<string>;
  linkProps: Omit<LinkProps, "textDecoration" | "children">;
  backgroundColor: string;

  color?: string;
  description?: string;
}

// TODO: ACHAR UM NOME MELHOR PARA ESSE COMPONENTE
// TODO: MELHORAR A TRATATIVA PARA A RESOLUÇÃO DAS IMAGENS
const CardWithSolidDescription = ({
  src,
  title,
  height,
  buttonId,
  linkProps,
  description,
  backgroundColor,
  color = "white",
}: CardWithSolidDescriptionProps) => {
  return (
    // TODO: TALVEZ SEJA MELHOR DEIXAR O backgroundImage COMO UM COMPONENTE SÓ PARA A IMAGEM
    <Flex
      color={color}
      height={height}
      overflow="hidden"
      borderRadius="30px"
      alignItems="flex-end"
      backgroundImage={src}
      backgroundSize="cover"
      backgroundPosition="center"
      backgroundRepeat="no-repeat"
    >
      <Flex
        gap="10px"
        width="full"
        maxHeight="250px"
        flexDirection="column"
        alignItems="flex-start"
        backgroundColor={backgroundColor}
        padding={{ base: "20px 0px 30px 30px", xl: "20px 0px 30px 50px" }}
      >
        <Text
          lineHeight={{ base: "25px", xl: "40px" }}
          whiteSpace="pre-line"
          fontWeight="bold"
          textTransform="uppercase"
          fontSize={{ base: "20px", md: "25px", xl: "35px" }}
        >
          {title}
        </Text>

        <RenderIf condition={!!description}>
          <Text
            lineHeight="20px"
            maxWidth={{ base: "90%", xl: "340px" }}
            fontSize={{ base: "14px", xl: "16px" }}
          >
            {description}
          </Text>
        </RenderIf>

        <Link id={buttonId} textDecoration="unset !important" {...linkProps}>
          <Button
            fontFamily="Montserrat, system-ui"
            mt="15px"
            borderWidth="2px"
            borderStyle="solid"
            borderColor={color}
            borderRadius="full"
            textTransform="uppercase"
            fontWeight={700}
          >
            Saiba mais
          </Button>
        </Link>
      </Flex>
    </Flex>
  );
};

export default CardWithSolidDescription;
