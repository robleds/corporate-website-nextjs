import { useForm } from "react-hook-form";

import * as cardsRepository from "services/pipefy/modules/cards/cardsRepository";

import useToast from "hooks/useToast";

interface FormToGetSolarKitFields {
  name: string;
  email: string;
  phone: string;
}

const useFormToGetSolarKit = () => {
  const toastSuccess = useToast({
    status: "success",
    description: "Dados enviados com sucesso, em breve entraremos em contato.",
  });
  const toastError = useToast({
    status: "error",
    description:
      "Ocorreu um erro ao tentar enviar seus dados, tente novamente.",
  });

  const {
    reset,
    setValue,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<FormToGetSolarKitFields>();

  const submitSolarKitForm = async ({
    email,
    name,
    phone,
  }: FormToGetSolarKitFields) => {
    try {
      await cardsRepository.createCard({
        pipeId: 302210189, // se tivermos uma diferenciação dos environments e o pipeId não continue igual creio que poderemos jogar o pipeId para dentro do cardsRepository e tratar ele lá dentro olhando para o environment
        title: name,
        fieldsAttributes: {
          e_mail: email,
          telefone: phone,
          nome_completo_1: name,
        },
      });

      toastSuccess();
      reset();
    } catch (e) {
      toastError();
    }
  };

  return {
    errors,
    setValue,
    register,
    isSubmitting,
    submitSolarKitForm: handleSubmit(submitSolarKitForm),
  };
};

export default useFormToGetSolarKit;
