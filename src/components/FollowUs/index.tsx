import { Flex, Text } from "@chakra-ui/react";

import Icon from "components/Icon";
import Link from "components/Link";

const FollowUs = () => {
  return (
    <Flex gap={{ base: "10px", md: "16px" }} alignItems="center">
      <Text fontWeight="bold" color="gray">
        Siga-nos:
      </Text>

      <Link href="https://www.instagram.com/sejasol/" isExternal>
        <Icon
          color="gray"
          as="AiFillInstagram"
          boxSize={{ base: "33px", sm: "26px", md: "33px" }}
        />
      </Link>

      <Link href="https://www.facebook.com/sol.copernico" isExternal>
        <Icon
          color="gray"
          as="BsFacebook"
          boxSize={{ base: "33px", sm: "26px", md: "33px" }}
        />
      </Link>

      <Link
        isExternal
        href="https://www.youtube.com/channel/UC47nSwtwnjckjvSCKtaXiSA/featured"
      >
        <Icon
          color="gray"
          as="BsYoutube"
          boxSize={{ base: "33px", sm: "26px", md: "33px" }}
        />
      </Link>

      <Link href="https://www.linkedin.com/company/seja-sol/" isExternal>
        <Icon
          color="gray"
          as="BsLinkedin"
          boxSize={{ base: "33px", sm: "26px", md: "33px" }}
        />
      </Link>
    </Flex>
  );
};

export default FollowUs;
