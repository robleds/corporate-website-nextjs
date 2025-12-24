import { useForm } from "react-hook-form";

import * as salesforceRepository from "services/salesforceRepository";

import useToast from "hooks/useToast";

interface NewsletterForm {
  email: string;
  terms: boolean;
}

const useSubscribeNewsletterForm = () => {
  const toastErro = useToast({
    status: "error",
    description:
      "Ocorreu um problema ao tentar cadastrar seu e-mail, tente novamente",
  });
  const toastSuccess = useToast({
    status: "success",
    description: "E-mail cadastrado em nossa newsletter com sucesso!",
  });

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<NewsletterForm>();

  const subscribeNewsletter = async ({ email }: NewsletterForm) => {
    const res = await salesforceRepository.subscribeNewsletter(email);

    if (!res.ok) {
      toastErro();
      return;
    }

    toastSuccess();
  };

  return {
    register,
    isSubmitting,
    onSubmit: handleSubmit(subscribeNewsletter),
  };
};

export default useSubscribeNewsletterForm;
