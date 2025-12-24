import { Flex } from "@chakra-ui/react";

import BannerCallToAction from "./components/BannerCallToAction";
import Cards from "./components/Cards";
import CarouselWithMenu from "./components/CarouselWithMenu";
import FAQ from "./components/FAQ";
import NumbersOfHighlight from "./components/NumbersOfHighlight";
import StepByStepForPortability from "./components/StepByStepForPortability";

const Home = () => {
  return (
    <Flex gap="50px" flexDirection="column" paddingBottom="50px">
      {/* TODO: DEIXAR O HTML SEMÂNTICO, OS COMPONENTES AQUI PODEM SER sections */}
      <CarouselWithMenu />

      <NumbersOfHighlight />

      <StepByStepForPortability />

      <BannerCallToAction />

      <Cards />

      <FAQ />
    </Flex>
  );
};

export default Home;
