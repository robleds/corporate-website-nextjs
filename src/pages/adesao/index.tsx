import AccessionModule from "modules/Accession";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const Accession: NextPageWithLayout = () => {
  return <AccessionModule />;
};

Accession.getLayout = (page: JSX.Element) => (
  <MainLayout disableHireNowButton>{page}</MainLayout>
);

export default Accession;
