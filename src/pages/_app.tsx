import { NextPage } from "next";
import type { AppProps } from "next/app";
import Head from "next/head";
import Script from "next/script";

import AuthProvider from "contexts/AuthContext";
import ComponentsVisibleInUIProvider from "contexts/ComponentsVisibleInUIContext";
import ThemeProvider from "contexts/ThemeContext";

import useTagManager from "hooks/useTagManager";

import NextPageWithLayout from "types/NextPageWithLayout";

interface MyAppProps extends Omit<AppProps, "Component"> {
  Component: NextPage & Partial<NextPageWithLayout>;
}

const noLayout = (page: JSX.Element) => page;

const MyApp = ({ Component, pageProps }: MyAppProps) => {
  useTagManager();

  const getLayout = Component.getLayout ?? noLayout;

  return (
    <>
      <Head>
        <title>SOL Copérnico - Energia que renova</title>
      </Head>
      <Script src="https://unpkg.com/blip-chat-widget" type="text/javascript" />

      <ThemeProvider>
        <AuthProvider>
          <ComponentsVisibleInUIProvider>
            {getLayout(<Component {...pageProps} />)}
          </ComponentsVisibleInUIProvider>
        </AuthProvider>
      </ThemeProvider>
    </>
  );
};

export default MyApp;
