import { Flex } from "@chakra-ui/react";

import * as S from "./styles";

import Highlight, { HighlightProps } from "../../../../components/Highlight";

const HIGHLIGHTS: HighlightProps[] = [
  {
    number: "100%",
    floatText: "Presente em",
    numberColor: "#457a7d",
    explanationForNumber: "do território brasileiro",
  },
  {
    number: 59,
    floatText: "Com",
    numberColor: "#d68233",
    explanationForNumber: "usinas solares",
  },
  {
    number: 345,
    floatText: "Redução de",
    numberColor: "#6b87b8",
    explanationForNumber: "TON de CO2 por mês",
  },
  {
    number: 5000,
    floatText: "Mais de",
    numberColor: "#8ebac9",
    explanationForNumber: "residências conectadas",
  },
];

const NumbersOfHighlight = () => {
  return (
    <Flex
      justify="space-between"
      gap={{ base: "28px", xl: "unset" }}
      overflowX="scroll"
      mr={{
        base: "0px",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
      ml={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
      sx={S.removeScrollbar}
    >
      {HIGHLIGHTS.map((highlightProps, idx) => (
        <Highlight key={idx} {...highlightProps} />
      ))}
    </Flex>
  );
};

export default NumbersOfHighlight;
