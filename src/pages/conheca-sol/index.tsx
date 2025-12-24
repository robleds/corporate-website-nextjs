import MeetSOLModule from "modules/MeetSOL";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const MeetSOL: NextPageWithLayout = () => {
  return <MeetSOLModule />;
};

MeetSOL.getLayout = (page: JSX.Element) => <MainLayout>{page}</MainLayout>;

export default MeetSOL;
