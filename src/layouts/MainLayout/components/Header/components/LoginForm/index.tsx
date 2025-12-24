import { useForm } from "react-hook-form";

import { isValidCNPJ, isValidCPF } from "@brazilian-utils/brazilian-utils";
import { useAuth } from "contexts/AuthContext";
import { LoginData } from "services/api/modules/users/usersTypes";
import maskToInput from "utils/maskToInput";

import { Flex } from "@chakra-ui/react";

import Button from "components/Button";
import Input from "components/Input";
import InputMask from "components/InputMask";

const LoginForm = () => {
  const { handleLogin } = useAuth();

  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>();

  return (
    <form onSubmit={handleSubmit(handleLogin)}>
      <Flex alignItems="center">
        <InputMask
          setValue={setValue}
          getMask={maskToInput.cpfOrCNPJ}
          {...register("document", {
            validate: (val = "") => isValidCPF(val) || isValidCNPJ(val),
          })}
        >
          <Input
            size="sm"
            width="140px"
            borderWidth="2px"
            borderColor="black"
            borderRadius="10px"
            placeholder="CPF ou CNPJ"
            isInvalid={!!errors.document}
            wrapperProps={{ display: "flex" }}
            _hover={{}}
            _placeholder={{ color: "black" }}
            label={{
              children: "Já sou cliente:",
              display: "flex",
              color: "gray",
              alignItems: "center",
              marginBottom: "unset",
            }}
          />
        </InputMask>

        <Button
          type="submit"
          size="sm"
          isLoading={isSubmitting}
          variant="ghost"
          borderRadius="unset"
          fontWeight={700}
        >
          Entrar
        </Button>
      </Flex>
    </form>
  );
};

export default LoginForm;
