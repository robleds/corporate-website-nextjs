import fetchApi from "services/api";
import { getOnlyNumbers } from "utils/formatters";

import { CreateUserData, LoginData } from "./usersTypes";

const USERS_ENDPOINT = "/users";

export const createUser = (data: CreateUserData) => {
  const cloneData = { ...data };

  cloneData.documentInfo[0] = {
    ...data.documentInfo[0],
    value: getOnlyNumbers(cloneData.documentInfo[0].value),
  };

  if (cloneData.companyInfo) {
    cloneData.companyInfo.documentInfo[0] = {
      ...cloneData.companyInfo.documentInfo[0],
      value: getOnlyNumbers(cloneData.companyInfo.documentInfo[0].value),
    };
  }

  return fetchApi(USERS_ENDPOINT, {
    method: "POST",
    body: cloneData,
  });
};

export const login = ({ document }: LoginData) => {
  const onlyNumbers = getOnlyNumbers(document);

  return fetchApi(`${USERS_ENDPOINT}/login`, {
    method: "POST",
    body: { document: onlyNumbers },
  });
};
