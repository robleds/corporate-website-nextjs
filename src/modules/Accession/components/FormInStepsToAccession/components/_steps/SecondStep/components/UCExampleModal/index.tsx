import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  ModalProps,
} from "@chakra-ui/react";

import Image from "components/Image";

type UCExampleModalProps = Pick<ModalProps, "isOpen" | "onClose">;

const UCExampleModal = ({ isOpen, onClose }: UCExampleModalProps) => {
  return (
    <Modal isCentered isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />

      <ModalContent m="20px">
        <ModalCloseButton />

        <ModalBody
          p={{ base: "50px 15px", sm: "20px 30px" }}
          display="flex"
          justifyContent="center"
        >
          <Image
            w="90%"
            h="600px"
            alt="exemplo de onde achar o número de instalação na conta de luz"
            src="/assets/images/others/numero-de-instalacao-conta-de-luz.png"
            objectFit="contain"
          />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default UCExampleModal;
