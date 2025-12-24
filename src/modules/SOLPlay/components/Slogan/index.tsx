import Image from "next/image";

import { Box, Text } from "@chakra-ui/react";

const Slogan = () => {
  return (
    <>
      <Box
        position="relative"
        width={{ base: "180px", sm: "200px", lg: "250px", xl: "296px" }}
        height={{ base: "70px", sm: "70px", lg: "100px", xl: "130px" }}
      >
        <Image
          layout="fill"
          alt="sol-play logo"
          objectFit="contain"
          src="/assets/images/logo/sol-play.png"
        />
      </Box>

      <Text
        color="white"
        fontSize={{
          base: "34px",
          xs: "20px",
          sm: "28px",
          md: "34px",
          lg: "40px",
        }}
        fontWeight={300}
        maxWidth={{ base: "90%", xs: "50%", sm: "350px", md: "500px" }}
        textTransform="uppercase"
      >
        Leve a energia do <strong>sol</strong> para a sua casa.
      </Text>
    </>
  );
};

export default Slogan;
