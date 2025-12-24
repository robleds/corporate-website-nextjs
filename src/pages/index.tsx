import HomeModule from "modules/Home";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const Home: NextPageWithLayout = () => {
  return <HomeModule />;
};

Home.getLayout = (page) => <MainLayout>{page}</MainLayout>;

export default Home;
