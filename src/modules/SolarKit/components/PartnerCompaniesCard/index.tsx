import { Flex, Text, Box, Center, ResponsiveValue } from "@chakra-ui/react";

import Image, { ImageProps } from "components/Image";

const PARTNER_COMPANIES_IMAGES: Pick<ImageProps, "src" | "alt">[] = [
  {
    src: "/assets/images/logo/partnerCompanies/astronergy.png",
    alt: "astronergy",
  },
  {
    src: "/assets/images/logo/partnerCompanies/cps.png",
    alt: "cps",
  },
  {
    src: "/assets/images/logo/partnerCompanies/hoy.png",
    alt: "hoy",
  },
  {
    src: "/assets/images/logo/partnerCompanies/longi.png",
    alt: "longi",
  },
  {
    src: "/assets/images/logo/partnerCompanies/sungrow.png",
    alt: "sungrow",
  },
  {
    src: "/assets/images/logo/partnerCompanies/linha-ssmaz.png",
    alt: "linha ssmaz",
  },
];

interface PartnerCompaniesCardProps {
  display: ResponsiveValue<"none" | "flex">;
}

const PartnerCompaniesCard = ({ display }: PartnerCompaniesCardProps) => {
  return (
    <Flex
      display={display}
      direction={{ base: "column" }}
      align={{ base: "center", md: "unset" }}
      gap={{ sm: "5px", md: "15px", lg: "30px" }}
      w="100%"
    >
      <Center bgColor="white" borderRadius="2xl" py="7px" pl="30px" pr="10px">
        <Text
          fontSize={{ sm: "17px", md: "18px", xl: "20px" }}
          textAlign={{ base: "center" }}
        >
          Trabalhamos com os melhores e mais{"\n"}premiados equipamentos do
          mundo.
          <strong> Marcas parceiras:</strong>
        </Text>
      </Center>

      <Flex
        flex="1"
        wrap={{ base: "wrap" }}
        gap={{ base: "20px", xs: "50px" }}
        pb={10}
        pr={4}
        pl={4}
      >
        {PARTNER_COMPANIES_IMAGES.map(({ alt, src }) => (
          <Box
            key={alt}
            flex={{ base: "22%", md: "10%" }}
            w={{ base: "100px" }}
            h={{ base: "100px" }}
            bgColor="white"
            borderRadius="2xl"
            p="5px"
          >
            <Image
              w="100%"
              h="100%"
              objectFit="contain"
              alt={`logo ${alt}`}
              src={src}
            />
          </Box>
        ))}
      </Flex>
    </Flex>
  );
};

export default PartnerCompaniesCard;
