import { forwardRef } from "react";

import { useAuth } from "contexts/AuthContext";

import { Divider, Flex, Text, useTheme } from "@chakra-ui/react";

import Button from "components/Button";
import Link from "components/Link";

import LoginForm from "./components/LoginForm";

const Header = forwardRef<null, any>((_, ref) => {
  const { zIndices } = useTheme();

  const { isLogged, user, handleLogout } = useAuth();

  return (
    <Flex
      ref={ref}
      as="header"
      w="100%"
      position="fixed"
      zIndex={zIndices.sticky + 1}
      paddingY="9px"
      alignItems="center"
      backgroundColor="primary"
      display={{ base: "none", sm: "flex" }}
      paddingX={{
        sm: "smSpacingHorizontalToHeader",
        md: "mdSpacingHorizontalToHeader",
      }}
    >
      {isLogged ? (
        <Flex align="center">
          <Link isInternalPage href="/cliente">
            {user?.name as string}
          </Link>

          <Button
            onClick={handleLogout}
            size="sm"
            variant="ghost"
            borderRadius="unset"
          >
            Sair
          </Button>
        </Flex>
      ) : (
        <LoginForm />
      )}

      <Divider
        orientation="vertical"
        height="30px"
        marginX="10px"
        borderWidth="0.7px"
        borderColor="black"
      />

      <Link isExternal href="tel:08000680800">
        <Text fontWeight="bold">0800 068 0800</Text>
      </Link>
    </Flex>
  );
});

export default Header;
