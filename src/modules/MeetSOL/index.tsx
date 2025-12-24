import { Flex, Text } from "@chakra-ui/react";

import Button from "components/Button";
import Link from "components/Link";

import CardMeetSOL from "./components/CardMeetSOL";
import SOLPillars from "./components/SOLPillars";
import Title from "./components/Title";

const MeetSOL = () => {
  return (
    <Flex
      direction="column"
      gap={{ base: "30px", sm: "70px" }}
      pb={{ base: "50px", sm: "70px" }}
    >
      <Flex
        direction="column"
        h={{ base: "auto", sm: "93vh" }}
        minH={{ base: "unset", sm: "800px" }}
        align={{ sm: "center", lg: "unset" }}
        justify={{ sm: "center", lg: "unset" }}
        pos="relative"
        pt={{ base: "unset", sm: "smNavbarHeight" }}
        paddingX={{
          sm: "smSpacingHorizontalToMainWrappers",
          md: "mdSpacingHorizontalToMainWrappers",
          lg: "lgSpacingHorizontalToMainWrappers",
          xl: "240px",
        }}
      >
        <Flex
          align="flex-end"
          w="100%"
          h={{ base: "350px", sm: "100%" }}
          top="0px"
          left="0px"
          pb="30px"
          px={{ base: "baseSpacingHorizontalToMainWrappers", sm: "unset" }}
          pos={{ base: "static", sm: "absolute" }}
          backgroundImage="/assets/images/cardsBackgrounds/integrador.jpeg"
          backgroundPosition="center"
          backgroundSize="cover"
        >
          <Title display={{ base: "block", sm: "none" }} />
        </Flex>

        <CardMeetSOL
          title={<Title display={{ base: "none", sm: "block" }} />}
        />
      </Flex>

      <Flex
        paddingX={{
          base: "baseSpacingHorizontalToMainWrappers",
          sm: "smSpacingHorizontalToMainWrappers",
          md: "mdSpacingHorizontalToMainWrappers",
          lg: "lgSpacingHorizontalToMainWrappers",
          xl: "240px",
        }}
      >
        <SOLPillars />
      </Flex>

      <Flex
        direction="column"
        gap="20px"
        align="center"
        mt="50px"
        paddingX={{
          base: "baseSpacingHorizontalToMainWrappers",
          sm: "smSpacingHorizontalToMainWrappers",
          md: "mdSpacingHorizontalToMainWrappers",
          lg: "lgSpacingHorizontalToMainWrappers",
          xl: "240px",
        }}
      >
        <Text
          color="gray"
          fontSize={{ sm: "24px", md: "30px" }}
          whiteSpace="pre-line"
          textAlign="center"
        >
          Vamos juntos reduzir os gastos e aumentar os impactos positivos em
          nosso meio ambiente?
          <br />
          <br />
          <strong>Seja SOL.</strong>
        </Text>

        <Link
          id="GTM-quero-energia-solar"
          isInternalPage
          isButtonAsChildren
          href="/adesao"
        >
          <Button
            w="300px"
            backgroundColor="primary"
            borderRadius="full"
            color="gray"
            textTransform="uppercase"
            fontWeight={700}
          >
            Quero ter energia solar
          </Button>
        </Link>
      </Flex>
    </Flex>
  );
};

export default MeetSOL;
