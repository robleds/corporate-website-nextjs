import { useRef } from "react";

import { useComponentsVisibleInUI } from "contexts/ComponentsVisibleInUIContext";

import { Box, Flex } from "@chakra-ui/layout";

import useIsVisibleInUI from "hooks/useIsVisibleInUI";

import Footer from "./components/Footer";
import Header from "./components/Header";
import HireNowHideableButton from "./components/HireNowHideableButton";
import Navbar, { NavbarProps } from "./components/Navbar";
import WhatsappFloatButton from "./components/WhatsappFloatButton";

interface MainLayoutProps {
  children: JSX.Element;
  navbarProps?: Pick<NavbarProps, "background">;
  disableHireNowButton?: boolean;
}

const NAVBAR_HEIGHT: NavbarProps["height"] = { base: 90, sm: 125 };

const MainLayout = ({ children, navbarProps }: MainLayoutProps) => {
  const headerRef = useRef(null);

  const headerIsVisible = useIsVisibleInUI(headerRef);

  useComponentsVisibleInUI({
    componentName: "header",
    componentVisibility: headerIsVisible,
  });

  return (
    <>
      <Flex direction="column" w="100%" minH="100vh">
        <Header ref={headerRef} />
        <Navbar height={NAVBAR_HEIGHT} {...navbarProps} />

        <Box as="main">{children}</Box>

        <WhatsappFloatButton />

        <Footer />
      </Flex>

      <HireNowHideableButton />
    </>
  );
};

export default MainLayout;
