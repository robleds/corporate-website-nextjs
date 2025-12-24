import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

import * as viacepRepository from "services/viacepRepository";

const useCompanyStep = () => {
  const { getValues, setValue } = useFormContext();

  useEffect(() => {
    (async () => {
      try {
        const [
          currentCep,
          currentCity,
          currentStreet,
          currentState,
          currentComplement,
          currentProvince,
        ] = getValues([
          "company.address.zipCode",
          "company.address.city",
          "company.address.street",
          "company.address.state",
          "company.address.complement",
          "company.address.province",
        ]);

        const res = await viacepRepository.getAddressInfoByCEP(currentCep);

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

        setValue("company.address.city", city);
        setValue("company.address.state", state);
        setValue("company.address.street", street);
        setValue("company.address.complement", complement);
        setValue("company.address.province", province);
      } catch (e) {
        console.error("Erro ao tentar conseguir informações via cep");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};

export default useCompanyStep;
