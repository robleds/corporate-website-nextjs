import { useRef } from "react";

import { useAuth } from "contexts/AuthContext";

import {
  Box,
  Flex,
  ResponsiveValue,
  useBoolean,
  useOutsideClick,
} from "@chakra-ui/react";

import Button from "components/Button";

import HideableMenu from "./components/HideableMenu";
import LoginModal from "./components/LoginModal";
import Logo from "./components/Logo";
import OpenMenuButton from "./components/OpenMenuButton";

import * as S from "./styles";

export interface NavbarProps {
  height: ResponsiveValue<number>;

  background?: ResponsiveValue<string>;
}

const DEFAULT_BACKGROUND =
  "linear-gradient(rgba(0 0 0 / 75%) 5%, rgba(0, 0, 0, 0) 125%)";

const Navbar = ({ height, background = DEFAULT_BACKGROUND }: NavbarProps) => {
  const { isLogged, handleLogout } = useAuth();

  const hideableMenuRef = useRef(null);
  const refToPortalOfLoginModal = useRef(null);

  const [menuIsOpen, setMenuIsOpen] = useBoolean(false);
  const [loginModalIsOpen, setLoginModalIsOpen] = useBoolean(false);

  useOutsideClick({
    enabled: menuIsOpen,
    ref: hideableMenuRef,
    handler: setMenuIsOpen.toggle,
  });

  return (
    <>
      <Flex
        as="nav"
        height={height}
        paddingY="15px"
        top={{ base: "0px", sm: "0px" }}
        zIndex="sticky"
        position="fixed"
        width="100%"
        flexDirection="column"
        justifyContent="flex-end"
        background={background}
        paddingX={{
          base: "smSpacingHorizontalToHeader",
          md: "mdSpacingHorizontalToHeader",
        }}
      >
        <Flex
          display={{ base: "flex", sm: "none" }}
          justifyContent="space-between"
        >
          <Logo />

          <S.Link id="GTM-contratar-header" isInternalPage href="/adesao">
            contratar
          </S.Link>

          <Flex ref={refToPortalOfLoginModal}>
            <Button
              color="white"
              fontSize={{ base: "12px", xs: "16px" }}
              textTransform="uppercase"
              isActive={loginModalIsOpen}
              onClick={isLogged ? handleLogout : setLoginModalIsOpen.on}
              _hover={{}}
              _active={{
                backgroundColor: "white",
                color: "gray",
                zIndex: "overModal",
              }}
            >
              {isLogged ? "Sair" : "Entrar"}
            </Button>
          </Flex>

          <OpenMenuButton onClick={setMenuIsOpen.toggle} />
        </Flex>

        <Flex
          justifyContent={{
            base: "center",
            sm: "space-between",
          }}
          sx={{
            "@media screen and (max-width: 730px)": {
              justifyContent: "flex-end",
            },
          }}
        >
          {/* TODO: ACHO QUE DA PARA CRIAR UM COMPONENTE PARA FACILITAR ESSE TIPO DE AÇÃO, COMPONENTE ACEITA PROPS TIPO: 'biggetThanSm' | 'biggetThanMd' */}
          <Box
            display={{
              base: "none",
              sm: "block",
            }}
            sx={{
              "@media screen and (max-width: 730px)": {
                display: "none",
              },
            }}
          >
            <Logo />
          </Box>

          <Flex
            justifyContent="space-between"
            gap={{ base: "15px", sm: "35px" }}
            width={{ base: "100%", sm: "unset" }}
            display={{ base: "none", sm: "flex" }}
          >
            <S.Link isInternalPage href="/portabilidade">
              Portabilidade
            </S.Link>

            <S.Link isInternalPage href="/kit-solar">
              Kit solar
            </S.Link>

            <S.Link isExternal href="https://vrhuijeq.copernico.com.br">
              Integrador
            </S.Link>

            <S.Link
              id="GTM-contratar-header"
              isInternalPage
              href="/adesao"
              textDecoration="unset !important"
            >
              <Button
                border="2px solid white"
                borderRadius="50px"
                textTransform="uppercase"
                fontSize="13px"
              >
                Contratar
              </Button>
            </S.Link>

            <Box display={{ base: "none", sm: "block" }}>
              <OpenMenuButton onClick={setMenuIsOpen.toggle} />
            </Box>
          </Flex>
        </Flex>

        <HideableMenu
          isOpen={menuIsOpen}
          ref={hideableMenuRef}
          toggleVisibility={setMenuIsOpen.toggle}
        />
      </Flex>

      <LoginModal
        isOpen={loginModalIsOpen}
        closeModal={setLoginModalIsOpen.off}
        refToPortal={refToPortalOfLoginModal}
      />
    </>
  );
};

export default Navbar;
