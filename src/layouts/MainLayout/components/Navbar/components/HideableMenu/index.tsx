import Image from "next/image";
import { forwardRef, useState } from "react";

import { Box, CloseButton, Flex, useBreakpointValue } from "@chakra-ui/react";

import FollowUs from "components/FollowUs";
import Link, { LinkProps } from "components/Link";

import * as S from "./styles";

interface HideableMenuProps {
  isOpen: boolean;
  toggleVisibility: () => void;
}

const MENU_OPTIONS: (LinkProps & { text: string })[] = [
  {
    text: "Portabilidade",
    href: "/portabilidade",
    isInternalPage: true,
    display: { base: "block", sm: "none" },
  },
  {
    text: "Kit Solar",
    href: "/kit-solar",
    isInternalPage: true,
    display: { base: "block", sm: "none" },
  },
  {
    text: "Integrador",
    href: "https://vrhuijeq.copernico.com.br",
    isExternal: true,
    display: { base: "block", sm: "none" },
    mb: "20px",
  },
  {
    text: "Conheça a sol",
    href: "/conheca-sol",
    isInternalPage: true,
  },
  {
    text: "Sol play",
    href: "/sol-play",
    isInternalPage: true,
  },
  {
    text: "Dicas de sustentabilidade",
    href: "https://blog.sejasol.com.br/category/sustentabilidade/",
    isExternal: true,
  },
  {
    text: "SOL News",
    href: "https://blog.sejasol.com.br/",
    isExternal: true,
  },
  { text: "FAQ", href: "/#faq", isInternalPage: true },
  { text: "Contato", href: "/contato", isInternalPage: true },
];

const HideableMenu = forwardRef<HTMLDivElement, HideableMenuProps>(
  ({ isOpen, toggleVisibility }, ref) => {
    const [isHidden, setIsHidden] = useState(!isOpen);

    const animatedDivWidth = useBreakpointValue({
      base: "320px",
      xs: "400px",
    });

    return (
      <S.AnimatedDiv
        ref={ref}
        initial={false}
        hidden={isHidden}
        animate={{ width: isOpen ? animatedDivWidth : "0px" }}
        onAnimationStart={() => setIsHidden(false)}
        onAnimationComplete={() => setIsHidden(!isOpen)}
      >
        <Flex
          gap="10px"
          direction="column"
          justify="space-between"
          height={{ base: "100vh", sm: "fit-content" }}
          bgColor="primary"
          p="10px 15px 15px 25px"
        >
          <Box>
            <Flex justifyContent="flex-end">
              <CloseButton onClick={toggleVisibility} />
            </Flex>

            <Flex flexDirection="column" alignItems="flex-start" gap="5px">
              {MENU_OPTIONS.map(({ text, ...linkProps }, idx) => (
                <Link
                  key={idx}
                  color="gray"
                  fontWeight={700}
                  textTransform="uppercase"
                  onClick={toggleVisibility}
                  _hover={{ color: "#B87F47", textDecoration: "none" }}
                  {...linkProps}
                >
                  {text}
                </Link>
              ))}
            </Flex>
          </Box>

          <Box
            width="300px"
            height="221px"
            marginTop="40px"
            marginLeft="auto"
            marginBottom="20px"
            position="relative"
          >
            <Image
              layout="fill"
              alt="triangles"
              objectFit="contain"
              src="/assets/images/others/triangles.png"
            />
          </Box>

          <Flex justifyContent="flex-end">
            <FollowUs />
          </Flex>
        </Flex>
      </S.AnimatedDiv>
    );
  }
);

export default HideableMenu;
