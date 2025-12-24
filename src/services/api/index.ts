import customFetch, { CustomRequestInit } from "lib/customFetch";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

const fetchApi = (path: string, requestInit?: CustomRequestInit) =>
  customFetch(`${apiUrl}${path}`, requestInit);

export default fetchApi;
