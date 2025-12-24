import { Flex } from "@chakra-ui/react";

import InternalInformations from "./components/InternalInformations";
import Newsletter from "./components/Newsletter";

const Footer = () => {
  return (
    <Flex
      as="footer"
      width="full"
      zIndex="docked"
      flexDirection="column"
      backgroundColor="white"
      marginBottom="52px"
    >
      <Newsletter />

      <InternalInformations />
    </Flex>
  );
};

export default Footer;
