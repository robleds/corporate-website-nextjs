import PrivacyPolicyModule from "modules/PrivacyPolicy";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const PrivacyPolicy: NextPageWithLayout = () => {
  return <PrivacyPolicyModule />;
};

PrivacyPolicy.getLayout = (page: JSX.Element) => (
  <MainLayout>{page}</MainLayout>
);

export default PrivacyPolicy;
