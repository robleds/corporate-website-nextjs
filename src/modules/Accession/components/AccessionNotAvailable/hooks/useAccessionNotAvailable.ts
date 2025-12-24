import { useRouter } from "next/router";
import { useCookies } from "react-cookie";

import * as cardsRepository from "services/pipefy/modules/cards/cardsRepository";
import * as viacepRepository from "services/viacepRepository";

import useMockLoading from "hooks/useMockLoading";
import useToast from "hooks/useToast";

const useAccessionNotAvailable = () => {
  const router = useRouter();
  const toastSuccess = useToast({
    status: "success",
    title: "Parabéns",
    description:
      "Você entrou na fila de espera, assim que for possível realizar sua adesão entraremos em contato",
  });

  const toastError = useToast({
    status: "error",
    description:
      "Ocorreu um erro ao tentar enviar seus dados, tente novamente.",
  });

  const [cookies] = useCookies(["illegibleUserData"]);

  const [isSubmitting, enterInQueue] = useMockLoading(async () => {
    const userData = cookies.illegibleUserData;

    try {
      const res = await viacepRepository.getAddressInfoByCEP(userData.zipCode);

      const data = res.ok ? await res.json() : {};

      const state = data?.uf;
      const city = data?.localidade;

      const fieldsAttributes = {
        cidade: city,
        estado: state,
        e_mail: userData.email,
        nome_completo: userData.name,
        valor_da_conta_mensal: userData.electricityBill,
      };

      await cardsRepository.createCard({
        pipeId: 302210982, // se tivermos uma diferenciação dos environments e o pipeId não continue igual creio que poderemos jogar o pipeId para dentro do cardsRepository e tratar ele lá dentro olhando para o environment
        title: userData.name,
        fieldsAttributes,
      });

      toastSuccess();

      router.push("/");
    } catch (e) {
      toastError();
    }
  });

  return {
    isSubmitting,
    enterInQueue,
  };
};

export default useAccessionNotAvailable;
