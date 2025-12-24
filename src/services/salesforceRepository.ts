import customFetch from "lib/customFetch";

const SALESFORCE_URL = process.env.NEXT_PUBLIC_SALESFORCE_SERVICE_URL;

interface CreateContactData {
  name: string;
  email: string;
  phone: string;
}

export const subscribeNewsletter = (email: string) =>
  customFetch(`${SALESFORCE_URL}/create`, {
    method: "POST",
    body: { email },
  });

export const createContact = (data: CreateContactData) =>
  customFetch(`${SALESFORCE_URL}/create-contact`, {
    method: "POST",
    body: data,
  });
