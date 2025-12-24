import ClientModule, { ClientProps } from "modules/Client";
import { LoginResponse } from "services/api/modules/users/usersTypes";
import getCookies from "utils/getCookies";

import MainLayout from "layouts/MainLayout";

import NextPageWithLayout from "types/NextPageWithLayout";

const Client: NextPageWithLayout<ClientProps> = (props) => {
  return <ClientModule {...props} />;
};

Client.getLayout = (page: JSX.Element) => <MainLayout>{page}</MainLayout>;

// no caso de a autenticação ficar mais complexa, talvez valha aplicar isso: https://next-auth.js.org/getting-started/client#custom-client-session-handling
export const getServerSideProps = ({ req }) => {
  const user = getCookies<LoginResponse>(req, "user");

  if (!user)
    return {
      redirect: {
        destination: "/",
      },
    };

  return { props: { user } };
};

export default Client;
