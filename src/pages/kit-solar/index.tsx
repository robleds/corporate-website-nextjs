import SolarKitModule from "modules/SolarKit";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const SolarKit: NextPageWithLayout = () => {
  return <SolarKitModule />;
};

SolarKit.getLayout = (page: JSX.Element) => <MainLayout>{page}</MainLayout>;

export default SolarKit;
