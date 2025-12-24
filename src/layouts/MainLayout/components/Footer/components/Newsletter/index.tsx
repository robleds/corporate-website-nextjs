import { Flex } from "@chakra-ui/react";

import FollowUs from "components/FollowUs";
import Image from "components/Image";

import SiteMap from "./components/SiteMap";
import SubscribeNewsletterForm from "./components/SubscribeNewsletterForm";

const Newsletter = () => {
  return (
    <Flex
      width="100%"
      paddingY="20px"
      backgroundColor="primary"
      paddingX={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Flex flex="1" width="100%" gap="31px" flexDirection="column">
        <SubscribeNewsletterForm />

        <SiteMap />
      </Flex>

      <Flex
        flex="1"
        gap="44px"
        alignItems="flex-end"
        flexDirection="column"
        justifyContent="center"
        display={{ base: "none", sm: "flex" }}
        sx={{
          "@media screen and (max-width: 650px)": {
            display: "none",
          },
        }}
      >
        <FollowUs />

        <Image
          w={{ sm: "242px", md: "332px" }}
          h={{ sm: "148px", md: "238px" }}
          alt="triangles"
          objectFit="contain"
          src="/assets/images/others/triangles.png"
        />
      </Flex>
    </Flex>
  );
};

export default Newsletter;
