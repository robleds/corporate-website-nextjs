import regExp from "./regExp";

export const formatCurrency = (value: number) =>
  Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value
  );

export const getOnlyNumbers = (val: string) =>
  val.replace(regExp.anyCharacterNotNumber, "");

export const getOnlyNumbersOfCurrency = (val: string) => {
  const onlyNumbersOfCurrency = val.replace(/[R]|[$]|[\s]|[.]/g, "");

  const hasAnyNumber = !!onlyNumbersOfCurrency;

  return parseFloat(hasAnyNumber ? onlyNumbersOfCurrency : "0");
};
