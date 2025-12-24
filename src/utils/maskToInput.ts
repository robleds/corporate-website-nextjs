import {
  formatCurrency,
  getOnlyNumbers,
  getOnlyNumbersOfCurrency,
} from "./formatters";
import regExp from "./regExp";

const maskToInput = {
  currencyMask: (nextValue: string) => {
    const onlyNumbersOfCurrency = getOnlyNumbersOfCurrency(nextValue);

    const valueAsCurrency = formatCurrency(onlyNumbersOfCurrency);

    const currencyMask = valueAsCurrency.replace(regExp.onlyNumbers, "9");

    return currencyMask;
  },

  cpfOrCNPJ: (nextValue) => {
    const onlyNumbers = getOnlyNumbers(nextValue);

    if (onlyNumbers.length <= 11) return "999.999.999-99";

    return "99.999.999/9999-99";
  },
};

export default maskToInput;
