/* eslint-disable no-var */
import { useState } from "react";

import { Box, Flex } from "@chakra-ui/react";

import Icon from "components/Icon";
import Image from "components/Image";
import Link from "components/Link";

declare global {
  var BlipChat: any;
}

const WhatsappFloatButton = () => {
  const [isOpen, setOpen] = useState(false);
  const [isOpenChat, setOpenChat] = useState(false);

  const toggleOpen = () => setOpen((state) => !state);

  const handleOpenChat = () => {
    setOpenChat(true);
    setOpen(false);

    new BlipChat()
      .withAppKey(
        "c29sY29wZXJuaWNvcm90ZWFkb3I6Y2U2MWY4MzctYjdlOS00MThjLWFmNTEtNTUzZjliNzI3Y2E3"
      )
      .withButton({ color: "#D7A64F", icon: "" })
      .withCustomCommonUrl("https://solcopernico.chat.blip.ai/")
      .withTarget("blip-chat")
      .build();
  };

  const handleCloseChat = () => setOpenChat(false);

  return (
    <>
      <Flex
        zIndex="overlay"
        pos="fixed"
        bottom={{ base: "60px", lg: "55px" }}
        right={{ base: "30px", lg: "45px" }}
        w={{ base: "50px", sm: "64px", lg: "70px" }}
        h={{ base: "240px" }}
      >
        {isOpen ? (
          <Flex flexDirection="column" justifyContent="flex-end">
            <Box
              backgroundColor="#D7A64F"
              borderRadius="100%"
              padding="18px"
              border="solid 1px #ddd"
              cursor="pointer"
              onClick={handleOpenChat}
              justifyContent="center"
              alignItems="center"
              display="flex"
              w={{ base: "50px", sm: "64px", lg: "70px" }}
              h={{ base: "50px", sm: "64px", lg: "70px" }}
              marginBottom={4}
            >
              <Image
                position="absolute"
                w={{ base: "30px", sm: "40px", lg: "45px" }}
                h={{ base: "30px", sm: "40px", lg: "45px" }}
                alt="Chat"
                src="/assets/images/icons/chat.svg"
                objectFit="contain"
                cursor="pointer"
              />
            </Box>
            <Link
              id="GTM-botao-whatsapp"
              isExternal
              href="https://api.whatsapp.com/send?phone=551131360251&text=Ol%C3%A1,%20quero%20falar%20com%20a%20SOL!"
              bgRepeat="no-repeat"
              w={{ base: "50px", sm: "64px", lg: "70px" }}
              h={{ base: "50px", sm: "64px", lg: "70px" }}
              bgSize="contain"
              bgImage="/assets/images/logo/whatsapp.png"
              marginBottom={4}
              onClick={toggleOpen}
            />
            <Box
              backgroundColor="#fff"
              borderRadius="100%"
              padding="18px"
              border="solid 1px #ddd"
              cursor="pointer"
              onClick={toggleOpen}
              justifyContent="center"
              alignItems="center"
              display="flex"
              w={{ base: "50px", sm: "64px", lg: "70px" }}
              h={{ base: "50px", sm: "64px", lg: "70px" }}
            >
              <Icon color="gray" as="FaTimes" boxSize={{ base: "32px" }} />
            </Box>
          </Flex>
        ) : (
          <Image
            zIndex="overlay"
            position="fixed"
            bottom={{ base: "60px", lg: "55px" }}
            right={{ base: "30px", lg: "45px" }}
            w={{ base: "50px", sm: "64px", lg: "70px" }}
            h={{ base: "50px", sm: "64px", lg: "70px" }}
            alt="Chat "
            src="/assets/images/logo/whatsapp.png"
            objectFit="contain"
            cursor="pointer"
            onClick={toggleOpen}
          />
        )}
      </Flex>

      <Flex
        display={isOpenChat ? "block" : "none"}
        position="fixed"
        bottom="0"
        right={{ base: "1rem", sm: "2rem" }}
        height={{ base: "80%", sm: "50%" }}
        width={{ base: "80%", sm: "22%" }}
        zIndex="overlay"
      >
        <Box
          backgroundColor="#fff"
          borderRadius="100%"
          border="solid 1px #ddd"
          cursor="pointer"
          justifyContent="center"
          alignItems="center"
          position="absolute"
          top="-4"
          right="-4"
          display="flex"
          w="38px"
          h="38px"
          onClick={handleCloseChat}
        >
          <Icon color="gray" as="FaTimes" boxSize={{ base: "20px" }} />
        </Box>
        <Flex id="blip-chat" height="100%" width="100%" />
      </Flex>
    </>
  );
};

export default WhatsappFloatButton;
