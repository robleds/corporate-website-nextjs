import { Center, Flex, useBoolean } from "@chakra-ui/react";

import AccessionNotAvailable from "./components/AccessionNotAvailable";
import FormInStepsToAccession from "./components/FormInStepsToAccession";
import Title from "./components/Title";

// import * as S from "./styles";

const Accession = () => {
  const [accessionIsNotAvailable, toggle] = useBoolean();

  return accessionIsNotAvailable ? (
    <AccessionNotAvailable />
  ) : (
    <Flex
      direction="column"
      gap={{ base: "30px", xs: "50px" }}
      minH="93vh"
      bgSize="cover"
      bgPos={{ base: "center", md: "center" }}
      bgImage="/assets/images/screenBackgrounds/adesao.png"
      paddingTop={{ base: "baseNavbarHeight", sm: "smNavbarHeight" }}
      pb="75px"
      paddingX={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
    >
      <Title />

      <Center>
        <FormInStepsToAccession onAccessionIsNotAvailable={toggle.on} />
      </Center>

      {/* componente comentado por hora pois ele voltará em breve */}
      {/* <Center gap="30px">
        <S.Button>Ajuda</S.Button>

        <S.Button>Passo-a-passo</S.Button>
      </Center> */}
    </Flex>
  );
};

export default Accession;
