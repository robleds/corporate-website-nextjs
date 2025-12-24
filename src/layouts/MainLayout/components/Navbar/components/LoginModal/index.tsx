import { RefObject } from "react";
import { useForm } from "react-hook-form";

import { isValidCNPJ, isValidCPF } from "@brazilian-utils/brazilian-utils";
import { useAuth } from "contexts/AuthContext";
import { LoginData } from "services/api/modules/users/usersTypes";
import maskToInput from "utils/maskToInput";

import {
  Flex,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
} from "@chakra-ui/react";

import Button from "components/Button";
import Input from "components/Input";
import InputMask from "components/InputMask";

interface LoginModalProps {
  isOpen: boolean;
  closeModal: () => void;
  refToPortal: RefObject<any>;
}

const LoginModal = ({ isOpen, closeModal, refToPortal }: LoginModalProps) => {
  const { handleLogin: login } = useAuth();

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>();

  const handleLogin = async (data) => {
    const isLogged = await login(data);

    if (!isLogged) return;

    closeModal();
  };

  const handleCloseModal = () => {
    if (isSubmitting) return;

    closeModal();
  };

  return (
    //   TODO: ACHO QUE DA PARA COMPOENTIZAR O Modal PARA TORNA-LO UM COMPONENTE INTERNO, MAS POR HORA NÃO VI NECESSIDADE
    <Modal
      isOpen={isOpen}
      onClose={handleCloseModal}
      portalProps={{ containerRef: refToPortal }}
    >
      <ModalOverlay />

      <ModalContent borderRadius="unset" width="90%">
        <ModalHeader>Já tenho uma conta:</ModalHeader>

        <ModalCloseButton />

        <ModalBody>
          <form onSubmit={handleSubmit(handleLogin)}>
            <Flex gap="20px" flexDirection="column">
              <InputMask
                setValue={setValue}
                getMask={maskToInput.cpfOrCNPJ}
                {...register("document", {
                  validate: (val = "") => isValidCPF(val) || isValidCNPJ(val),
                })}
              >
                <Input
                  borderWidth="2px"
                  borderColor="black"
                  borderRadius="unset"
                  isInvalid={!!errors.document}
                  placeholder="CPF ou CNPJ"
                  _placeholder={{ color: "black" }}
                />
              </InputMask>

              <Button
                isLoading={isSubmitting}
                type="submit"
                size="lg"
                borderRadius="full"
                backgroundColor="primary"
                textTransform="uppercase"
              >
                Entrar
              </Button>
            </Flex>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default LoginModal;
