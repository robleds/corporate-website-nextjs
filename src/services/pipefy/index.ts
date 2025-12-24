import { ApolloClient, createHttpLink, InMemoryCache } from "@apollo/client";

const pipefyClient = new ApolloClient({
  cache: new InMemoryCache(),
  link: createHttpLink({
    uri: process.env.NEXT_PUBLIC_PIPEFY_URL,
    headers: {
      authorization: `Bearer ${process.env.NEXT_PUBLIC_PIPEFY_TOKEN}`,
    },
  }),
});

export default pipefyClient;
