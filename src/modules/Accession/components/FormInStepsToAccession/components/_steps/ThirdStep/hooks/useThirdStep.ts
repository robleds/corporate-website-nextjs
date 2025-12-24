import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

import { isValidCEP as utilIsValidCEP } from "@brazilian-utils/brazilian-utils";
import * as viacepRepository from "services/viacepRepository";

const useThirdStep = () => {
  const { getValues, setValue, watch } = useFormContext();

  const currentCEP = watch("address.zipCode");

  useEffect(() => {
    const isValidCEP = utilIsValidCEP(currentCEP);

    if (!isValidCEP) return;

    (async () => {
      try {
        const [
          currentCity,
          currentStreet,
          currentState,
          currentComplement,
          currentProvince,
        ] = getValues([
          "address.city",
          "address.street",
          "address.state",
          "address.complement",
          "address.province",
        ]);

        const res = await viacepRepository.getAddressInfoByCEP(currentCEP);

        if (!res.ok) return;

        const data = await res.json();

        if (data.erro) return;

        const state = currentState ? currentState : data.uf;
        const province = currentProvince ? currentProvince : data.bairro;
        const city = currentCity ? currentCity : data.localidade;
        const street = currentStreet ? currentStreet : data.logradouro;
        const complement = currentComplement
          ? currentComplement
          : data.complemento;

        setValue("address.city", city);
        setValue("address.state", state);
        setValue("address.street", street);
        setValue("address.complement", complement);
        setValue("address.province", province);
      } catch (e) {
        console.error("Erro ao tentar conseguir informações via cep");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCEP]);
};

export default useThirdStep;
