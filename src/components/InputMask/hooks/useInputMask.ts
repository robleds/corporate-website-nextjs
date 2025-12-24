import { useCallback } from "react";

import { OnChange } from "..";

export type TypeableCharacters = "9" | "a" | "*" | ",";

export interface UseInputMaskProps {
  getMask: (nextValue: string) => string;
  setValue: (value: string) => void;
}

const MASK_REGEX_DICTIONARY: Record<TypeableCharacters, string> = {
  9: "[0-9]",
  a: "[A-Za-z]",
  "*": "[A-Za-z0-9]",
  ",": "[,]",
};

const useInputMask = ({ getMask, setValue }: UseInputMaskProps) => {
  const typeableCharacters = Object.keys(MASK_REGEX_DICTIONARY);

  const handleSetInputValue = useCallback(
    (nextValue: string, mask: string) => {
      const splittedMask = mask.split("");

      const onlyTypeablesCharacters = splittedMask.filter((maskCharacter) =>
        typeableCharacters.includes(maskCharacter)
      );

      const filtredMaskRegex = Array.from(new Set(onlyTypeablesCharacters)).map(
        (typeableType) => MASK_REGEX_DICTIONARY[typeableType]
      );

      const regexToSearchTypeables = new RegExp(
        filtredMaskRegex.join("|"),
        "g"
      );

      const onlyCharactersSplittedNextValue =
        nextValue.match(regexToSearchTypeables) ?? [];

      const splittedNextValue: string[] = [];

      splittedMask.forEach((currentMaskSubstring) => {
        const hasCharactersToInsert = !!onlyCharactersSplittedNextValue.length;

        if (!hasCharactersToInsert) return;

        const currentRegex = MASK_REGEX_DICTIONARY[currentMaskSubstring];

        const isTypeable = !!currentRegex;

        if (!isTypeable) return splittedNextValue.push(currentMaskSubstring);

        const nextSubstring = onlyCharactersSplittedNextValue.shift();

        const isValidCharacterToThisLocation = new RegExp(currentRegex).test(
          nextSubstring ?? ""
        );

        if (!nextSubstring || !isValidCharacterToThisLocation) return;

        splittedNextValue.push(nextSubstring);
      });

      const formattedNextValue = splittedNextValue.join("");

      setValue(formattedNextValue);
    },
    [typeableCharacters, setValue]
  );

  const handleOnChange: OnChange = useCallback(
    (e) => {
      const nextValue = e.target.value;

      const mask = getMask(nextValue);

      handleSetInputValue(nextValue, mask);
    },
    [handleSetInputValue, getMask]
  );

  return {
    handleOnChange,
  };
};

export default useInputMask;
