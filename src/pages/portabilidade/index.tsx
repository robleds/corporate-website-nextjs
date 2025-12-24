import PortabilityModule from "modules/Portability";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const Portability: NextPageWithLayout = () => {
  return <PortabilityModule />;
};

Portability.getLayout = (page: JSX.Element) => <MainLayout>{page}</MainLayout>;

export default Portability;
