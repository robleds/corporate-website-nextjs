import ContactModule from "modules/Contact";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const Contact: NextPageWithLayout = () => {
  return <ContactModule />;
};

Contact.getLayout = (page: JSX.Element) => <MainLayout>{page}</MainLayout>;

export default Contact;
