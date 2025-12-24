/* eslint-disable @typescript-eslint/no-explicit-any */
export interface CustomRequestInit extends Omit<RequestInit, "body"> {
  body?: Record<string, any>;
  params?: Record<string, any>;
}

const customFetch = async (url: string, requestInit?: CustomRequestInit) => {
  const headers = {
    "Content-Type": "application/json",
    ...requestInit?.headers,
  };

  const body = JSON.stringify(requestInit?.body);

  const params = new URLSearchParams(requestInit?.params).toString();
  const paramsString = params ? `?${params}` : ``;
  delete requestInit?.params;

  return fetch(`${url}${paramsString}`, {
    ...requestInit,
    body,
    headers,
  });
};

export default customFetch;
