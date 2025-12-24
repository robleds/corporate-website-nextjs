import { useRouter } from "next/router";

import { Flex, useTheme } from "@chakra-ui/react";

import PrivacyPolicyAndTermsOfUseLegalPerson from "./components/PrivacyPolicyAndTermsOfUseLegalPerson";
import PrivacyPolicyGroup, {
  PrivacyPolicyGroupProps,
} from "./components/PrivacyPolicyGroup";
import TermsOfPrivacyPhysicPerson from "./components/TermsOfPrivacyPhysicPerson";
import TermsOfUsePhysicPerson from "./components/TermsOfUsePhysicPerson";
import Title from "./components/Title";

const FILTER_PRIMARY_COLOR =
  "brightness(0) saturate(100%) invert(96%) sepia(8%) saturate(6778%) hue-rotate(322deg) brightness(111%) contrast(87%)";

const PHYSIC_PERSON_IMAGE_PROPS: PrivacyPolicyGroupProps["title"]["imageProps"] =
  {
    alt: "ícone pessoa física",
    h: "120px",
    w: "80%",
    objectFit: "contain",
    src: "/assets/images/icons/house-2.svg",
    filter: FILTER_PRIMARY_COLOR,
    alignSelf: "flex-end",
  };

const LEGAL_PERSON_IMAGE_PROPS: PrivacyPolicyGroupProps["title"]["imageProps"] =
  {
    alt: "ícone pessoa jurídica",
    h: "80px",
    w: "80%",
    objectFit: "contain",
    src: "/assets/images/icons/business-3.svg",
    filter: FILTER_PRIMARY_COLOR,
  };

const PrivacyPolicy = () => {
  const { space } = useTheme();
  const router = useRouter();

  const termIndex = router.query?.term;

  return (
    <Flex
      minHeight="93vh"
      paddingBottom="40px"
      paddingTop={`calc(${space.smNavbarHeight} + 10px)`}
      paddingX="10px"
      alignItems="center"
      justifyContent="center"
    >
      <Flex flexDirection="column" gap="40px">
        <Title />

        <Flex
          flexDirection="column"
          gap={{ base: "60px", sm: "100px" }}
          maxWidth="1200px"
        >
          {(termIndex === "pf" || termIndex === undefined) && (
            <PrivacyPolicyGroup
              defaultIndex={termIndex === "pf" ? [0, 1] : undefined}
              title={{
                desciption: "Pessoa Física",
                imageProps: PHYSIC_PERSON_IMAGE_PROPS,
              }}
              accordionsItems={[
                {
                  title: "Termos de uso",
                  description: <TermsOfUsePhysicPerson />,
                },
                {
                  title: "Aviso de Privacidade",
                  description: <TermsOfPrivacyPhysicPerson />,
                },
              ]}
            />
          )}

          {(termIndex === "pj" || termIndex === undefined) && (
            <PrivacyPolicyGroup
              defaultIndex={termIndex === "pj" ? 0 : undefined}
              title={{
                desciption: "Pessoa Jurídica",
                imageProps: LEGAL_PERSON_IMAGE_PROPS,
              }}
              accordionsItems={[
                {
                  title: "Política de privacidade e termos de uso",
                  description: <PrivacyPolicyAndTermsOfUseLegalPerson />,
                },
              ]}
            />
          )}
        </Flex>
      </Flex>
    </Flex>
  );
};

export default PrivacyPolicy;
