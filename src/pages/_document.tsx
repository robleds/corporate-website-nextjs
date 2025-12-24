import { Html, Head, Main, NextScript } from "next/document";

const Document = () => {
  return (
    <Html lang="pt-BR">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        />

        <meta
          name="description"
          content="A SOL Copérnico nasceu com o propósito de democratizar a energia solar e sustentável no Brasil"
        />
        <meta
          name="keywords"
          content="sol copernico, sol copérnico, solcopernico, copernico solar, sol copérnico cemig, copernico energia renovavel, copérnico energias renováveis, copernico, empresa sol copernico, sol copernico energia solar, copernico energia, copernico energia solar, solar copernico, energia renovavel, Sol Energia Sustentavel, Seja Sol, energia solar, usina solar, painel solar"
        />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="SOL Copérnico - Energia que renova"
        />
        <meta
          property="og:description"
          content="A SOL Copérnico nasceu com o propósito de democratizar a energia solar e sustentável no Brasil"
        />

        {process.env.NODE_ENV !== "production" && (
          <meta name="robots" content="noindex, nofollow" />
        )}
      </Head>

      <body>
        <Main />

        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
