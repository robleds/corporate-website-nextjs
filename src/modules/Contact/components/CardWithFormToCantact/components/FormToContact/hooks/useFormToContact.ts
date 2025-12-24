import { useForm } from "react-hook-form";

import customFetch from "lib/customFetch";

import useToast from "hooks/useToast";

interface FormToContactFields {
  name: string;
  email: string;
  subject: string;
  phone: string;
  message: string;
}

const useFormToContact = () => {
  const toastSuccess = useToast({
    status: "success",
    description: "Dados enviados com sucesso, em breve entraremos em contato.",
  });

  const toastError = useToast({
    status: "error",
    description:
      "Ocorreu um erro ao tentar enviar sua mensagem, tente novamente.",
  });

  const {
    reset,
    setValue,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<FormToContactFields>();

  const submitMessage = async (data: FormToContactFields) => {
    // não estamos utilizando um repository aqui pois é uma lambda criada apenas para isso, caso ela seja utilizada em mais lugares criamos um repository
    const res = await customFetch(
      "https://uwposbycx4.execute-api.us-west-1.amazonaws.com/MailSender/send",
      {
        method: "POST",
        body: data,
      }
    );

    if (!res.ok) {
      toastError();
      return;
    }

    toastSuccess();
    reset();
  };

  return {
    errors,
    setValue,
    register,
    isSubmitting,
    submitMessage: handleSubmit(submitMessage),
  };
};

export default useFormToContact;
