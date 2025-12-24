import { useMemo } from "react";

import { Grid, GridItem, Text } from "@chakra-ui/react";

import CardWithSolidDescription from "./components/CardWithSolidDescription";
import HireNowCard from "./components/HireNowCard";

const BASE_GRID_LAYOUT = `'contrate'
'portabilidade'
'sustentabilidade'
'integrador'
'kitSolar'
'blog'`;

const Cards = () => {
  const SustentabilidadeTitle = useMemo(
    () => (
      <>
        <Text as="span" fontWeight="100 !important">
          Dicas de{"\n"}
        </Text>
        sustentabilidade
      </>
    ),
    []
  );

  return (
    <Grid
      gap="25px"
      marginX={{
        base: "baseSpacingHorizontalToMainWrappers",
        sm: "smSpacingHorizontalToMainWrappers",
        md: "mdSpacingHorizontalToMainWrappers",
        lg: "lgSpacingHorizontalToMainWrappers",
        xl: "xlSpacingHorizontalToMainWrappers",
      }}
      templateAreas={{
        base: BASE_GRID_LAYOUT,
        sm: `'contrate contrate'
    'portabilidade portabilidade'
    'sustentabilidade integrador'
    'kitSolar blog'`,
        md: `'contrate contrate'
    'portabilidade portabilidade'
    'sustentabilidade integrador'
    'kitSolar blog'`,
        lg: `'contrate contrate contrate'
    'portabilidade portabilidade integrador'
    'kitSolar sustentabilidade integrador'
    'kitSolar sustentabilidade blog'`,
      }}
      sx={{
        "@media screen and (max-width: 750px)": {
          gridTemplateAreas: BASE_GRID_LAYOUT,
        },
      }}
    >
      <GridItem area="contrate">
        <HireNowCard />
      </GridItem>

      <GridItem area="portabilidade">
        <CardWithSolidDescription
          buttonId="GTM-portabilidade-cards-home"
          height={{ base: "400px", sm: "500px" }}
          title="Portabilidade"
          backgroundColor="#6b87b8"
          src="/assets/images/cardsBackgrounds/portabilidade.jpeg"
          description="Energia solar sem investimentos, sem obras e com economia de até 26% para o seu bolso."
          linkProps={{ href: "/portabilidade", isInternalPage: true }}
        />
      </GridItem>

      <GridItem area="integrador">
        <CardWithSolidDescription
          buttonId="GTM-integrador-cards-home"
          title="Integrador"
          backgroundColor="#d68233"
          src="/assets/images/cardsBackgrounds/integrador.jpeg"
          description="Espaço exclusivo para quem faz acontecer junto com a SOL"
          height={{
            base: "400px",
            sm: "500px",
            md: "100%",
          }}
          linkProps={{
            href: "https://vrhuijeq.copernico.com.br/#/",
            isExternal: true,
          }}
        />
      </GridItem>

      <GridItem area="sustentabilidade">
        <CardWithSolidDescription
          buttonId="GTM-sustentabilidade-cards-home"
          height={{ base: "400px", sm: "500px", lg: "600px" }}
          title={SustentabilidadeTitle}
          backgroundColor="#457a7d"
          src="/assets/images/cardsBackgrounds/sustentabilidade.png"
          description="Energia solar é energia limpa, gera impactos positivos ao planeta e às futuras gerações."
          // TODO: ACHO QUE PODEMOS JUNTAR AS PROPS isExternal e isInternalPage EM UMA SÓ
          linkProps={{
            href: "https://blog.sejasol.com.br/category/sustentabilidade/",
            isExternal: true,
          }}
        />
      </GridItem>

      <GridItem area="kitSolar">
        <CardWithSolidDescription
          buttonId="GTM-kit-solar-cards-home"
          color="gray"
          title="Kit Solar"
          backgroundColor="#eec552"
          height={{ base: "400px", sm: "500px", lg: "600px" }}
          src="/assets/images/cardsBackgrounds/kit-solar.jpeg"
          description="Gere a sua própria energia e economize na sua conta de luz."
          linkProps={{ href: "/kit-solar", isInternalPage: true }}
        />
      </GridItem>

      <GridItem area="blog">
        <CardWithSolidDescription
          buttonId="GTM-blog-cards-home"
          title="SOL News"
          backgroundColor="#8ebac9"
          src="/assets/images/cardsBackgrounds/blog.jpeg"
          description="Diversos conteúdos SOL pra ficar por dentro do que há de mais interessante no mercado de energia solar."
          linkProps={{ href: "https://blog.sejasol.com.br/", isExternal: true }}
          height={{
            base: "450px",
            sm: "500px",
          }}
        />
      </GridItem>
    </Grid>
  );
};

export default Cards;
