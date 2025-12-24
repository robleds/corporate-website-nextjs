import { NextPage } from "next";

type NextPageWithLayout<T = Record<string, unknown>> = NextPage<T> & {
  getLayout: (page: JSX.Element) => JSX.Element;
};

export default NextPageWithLayout;
