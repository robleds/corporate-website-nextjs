import SOLPlayModule from "modules/SOLPlay";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const SOLPlay: NextPageWithLayout = () => {
  return <SOLPlayModule />;
};

SOLPlay.getLayout = (page: JSX.Element) => <MainLayout>{page}</MainLayout>;

export default SOLPlay;
