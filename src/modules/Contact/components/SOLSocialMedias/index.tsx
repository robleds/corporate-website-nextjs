import { Flex, Text, useBreakpointValue } from "@chakra-ui/react";

import Icon from "components/Icon";
import Link from "components/Link";

const SOLSocialMedias = () => {
  const text = useBreakpointValue({
    base: "Ou fale pelas nossas redes sociais:",
    sm: "Ou, se preferir:",
  });

  return (
    <Flex flexDirection="column" gap="15px">
      <Text
        color="white"
        fontWeight="bold"
        fontSize={{ base: "14px", xs: "18px", sm: "14px" }}
      >
        {text}
      </Text>

      <Flex
        justifyContent={{ base: "space-around", sm: "space-between" }}
        gap="15px"
      >
        <Link href="https://www.instagram.com/sejasol/" isExternal>
          <Icon
            color="white"
            as="AiFillInstagram"
            boxSize={{ base: "33px", sm: "26px", md: "33px" }}
          />
        </Link>

        <Link href="https://www.facebook.com/sol.copernico" isExternal>
          <Icon
            color="white"
            as="BsFacebook"
            boxSize={{ base: "33px", sm: "26px", md: "26px" }}
          />
        </Link>

        <Link
          isExternal
          href="https://www.youtube.com/channel/UC47nSwtwnjckjvSCKtaXiSA/featured"
        >
          <Icon
            color="white"
            as="BsYoutube"
            boxSize={{ base: "33px", sm: "26px", md: "30px" }}
          />
        </Link>

        <Link href="https://www.linkedin.com/company/seja-sol/" isExternal>
          <Icon
            color="white"
            as="BsLinkedin"
            boxSize={{ base: "33px", sm: "26px", md: "27px" }}
          />
        </Link>
      </Flex>
    </Flex>
  );
};

export default SOLSocialMedias;
