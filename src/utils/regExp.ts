const regExp = {
  onlyNumbers: new RegExp(/\d/g),
  anyCharacterNotNumber: new RegExp(/[^\d]/g),
  onlyNumbersOfCurrency: new RegExp(
    /^\s*(?:[1-9]\d{0,2}(?:\.\d{3})*|0)(?:,\d{1,2})?$/g
  ),
};

export default regExp;
