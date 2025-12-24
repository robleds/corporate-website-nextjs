import { Flex } from "@chakra-ui/react";

import Background from "./components/Background";
import CardWithFormToCantact from "./components/CardWithFormToCantact";
import SOLPhoneAndWhatsapp from "./components/SOLPhoneAndWhatsapp";
import SOLSocialMedias from "./components/SOLSocialMedias";
import Title from "./components/Title";

const Contact = () => {
  return (
    <Flex
      direction={{ base: "column", sm: "row" }}
      justify={{ sm: "flex-end" }}
      align={{ sm: "center" }}
      minH={{ base: "900px", sm: "800px" }}
      pos="relative"
      bgColor="primary"
    >
      <Background title={<Title display={{ base: "block", sm: "none" }} />} />

      <Flex
        direction="column"
        pos="relative"
        mt={{ sm: "200px", md: "100px" }}
        paddingX={{
          base: "baseSpacingHorizontalToMainWrappers",
          sm: "smSpacingHorizontalToMainWrappers",
          md: "mdSpacingHorizontalToMainWrappers",
          lg: "lgSpacingHorizontalToMainWrappers",
          xl: "xlSpacingHorizontalToMainWrappers",
        }}
      >
        <CardWithFormToCantact
          title={<Title display={{ base: "none", sm: "block" }} />}
        />

        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          align={{ base: "center", sm: "flex-end" }}
          gap={{ base: "30px", sm: "unset" }}
          p="5px 25px"
        >
          <SOLSocialMedias />

          <SOLPhoneAndWhatsapp />
        </Flex>
      </Flex>
    </Flex>
  );
};

export default Contact;
