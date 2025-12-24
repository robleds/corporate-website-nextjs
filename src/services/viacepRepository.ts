const viacepUrl = "https://viacep.com.br";

export const getAddressInfoByCEP = (cep: string) =>
  fetch(`${viacepUrl}/ws/${cep}/json`);
