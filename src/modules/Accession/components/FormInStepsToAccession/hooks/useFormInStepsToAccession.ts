/* eslint-disable no-useless-escape */
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { FieldPath, useForm } from "react-hook-form";

import {
  isValidCEP,
  isValidPhone,
  isValidEmail,
  isValidCPF,
  isValidCNPJ,
} from "@brazilian-utils/brazilian-utils";
import { useAuth } from "contexts/AuthContext";
import { addDays } from "date-fns";
import customFetch from "lib/customFetch";
import * as usersRepository from "services/api/modules/users/usersRepository";
import {
  CivilStatus,
  CreateUserData,
} from "services/api/modules/users/usersTypes";
import * as salesforceRepository from "services/salesforceRepository";
import { getOnlyNumbersOfCurrency } from "utils/formatters";
import * as yup from "yup";

import { useToast as chakraUseToast } from "@chakra-ui/react";

import useToast from "hooks/useToast";
import useYupValidationResolver from "hooks/useYupValidationResolver";

export interface UseFormInStepsToAccessionProps {
  onAccessionIsNotAvailable: () => void;
}

interface Address {
  city: string;
  state: string;
  street: string;
  number: string;
  zipCode: string;
  province: string;
  complement?: string;
}

interface Company {
  name: string;
  CNPJ: string;
  email: string;
  phone: string;
  address: Address;
}

export type EnergyTo = "RESIDENCIA" | "COMERCIO" | "INDUSTRIA";

interface FormToAccessionFields {
  terms: boolean;
  termsFirstStep: boolean;
  uc: number;
  cpf: string;
  rg: string;
  nationality: string;
  name: string;
  phone: string;
  email: string;
  electricityBill: string;
  address: Address;
  civilStatus: CivilStatus;
  energyTo: EnergyTo;
  company?: Company;
  occupation?: string;
}

const DEFAULT_ACCESSION_FORM_VALIDATIONS = {
  terms: yup.boolean(),
  termsFirstStep: yup.boolean().isTrue(),
  name: yup.string().required(`Campo obrigatório`),
  uc: yup.number().required(`Campo obrigatório`),
  electricityBill: yup.string().required(`Campo obrigatório`),
  civilStatus: yup.string().required(`Campo obrigatório`),
  nationality: yup.string().required(`Campo obrigatório`),
  rg: yup
    .string()
    .required(`Campo obrigatório`)
    .test({
      test: (val = "") => val.length === 12,
      message: "RG inválido",
    }),
  phone: yup
    .string()
    .required(`Campo obrigatório`)
    .test({
      test: (val) => isValidPhone(val ?? ""),
      message: "Telefone inválido",
    }),
  email: yup
    .string()
    .required(`Campo obrigatório`)
    .test({
      test: (val) => isValidEmail(val ?? ""),
      message: "E-mail inválido",
    }),
  cpf: yup
    .string()
    .required(`Campo obrigatório`)
    .test({
      test: (val) => isValidCPF(val ?? ""),
      message: "CPF inválido",
    }),
  address: yup.object().shape({
    street: yup.string().required(`Campo obrigatório`),
    number: yup.string().required(`Campo obrigatório`),
    city: yup.string().required(`Campo obrigatório`),
    state: yup.string().required(`Campo obrigatório`),
    zipCode: yup
      .string()
      .required(`Campo obrigatório`)
      .test({ test: (val) => isValidCEP(val ?? ""), message: "CEP inválido" }),
  }),
};

const DEFAULT_COMPANY_ACCESSIION_FORM_VALIDATIONS = {
  company: yup.object().shape({
    name: yup.string().required(`Campo obrigatório`),
    phone: yup
      .string()
      .required(`Campo obrigatório`)
      .test({
        test: (val) => isValidPhone(val ?? ""),
        message: "Telefone inválido",
      }),
    email: yup
      .string()
      .required(`Campo obrigatório`)
      .test({
        test: (val) => isValidEmail(val ?? ""),
        message: "E-mail inválido",
      }),
    CNPJ: yup
      .string()
      .required(`Campo obrigatório`)
      .test({
        test: (val) => isValidCNPJ(val ?? ""),
        message: "CPF inválido",
      }),
    address: yup.object().shape({
      zipCode: yup.string().required(`Campo obrigatório`),
      street: yup.string().required(`Campo obrigatório`),
      number: yup.string().required(`Campo obrigatório`),
      city: yup.string().required(`Campo obrigatório`),
      state: yup.string().required(`Campo obrigatório`),
      province: yup.string().required(`Campo obrigatório`),
    }),
  }),
};

const useFormInStepsToAccession = ({
  onAccessionIsNotAvailable,
}: UseFormInStepsToAccessionProps) => {
  const toastSuccessAdd = useToast({
    status: "success",
    title: "Sucesso!",
    description:
      "Adesão feita com sucesso, em alguns dias entraremos em contato!",
    duration: 8000,
  });

  const toastErrorAdd = useToast({
    title: "Erro!",
    status: "error",
    description: "Ocorreu um erro inesperado, tenta novamente",
  });

  const toastErrorVerify = useToast({
    status: "error",
    description:
      "Ocorreu um erro ao tentar prosseguir com sua adesão, por favor tente mais tarde",
  });

  const toastInfoVerify = useToast({
    status: "info",
    description:
      "Você não preenche todos os requisitos, mas não fique de fora!",
  });

  const router = useRouter();

  const { handleLogin } = useAuth();
  const [_, setCookies] = useCookies(["illegibleUserData"]);

  const [companyAccessionFormValidations, setCompanyAccessionFormValidations] =
    useState({});

  const resolver = useYupValidationResolver(
    yup.object({
      ...DEFAULT_ACCESSION_FORM_VALIDATIONS,
      ...companyAccessionFormValidations,
    })
  );

  const formMethods = useForm<FormToAccessionFields>({
    resolver,
    defaultValues: {
      energyTo: "RESIDENCIA",
      electricityBill: "R$ 290,00",
    },
  });
  const formTrigger = formMethods.trigger;
  const formGetValues = formMethods.getValues;

  const isLegalPerson = formMethods.watch("energyTo") !== "RESIDENCIA";
  useEffect(() => {
    if (isLegalPerson)
      return setCompanyAccessionFormValidations(
        DEFAULT_COMPANY_ACCESSIION_FORM_VALIDATIONS
      );

    setCompanyAccessionFormValidations({});
  }, [isLegalPerson]);

  const validateStep = useCallback(
    (fieldsToValidate: FieldPath<FormToAccessionFields>[]) => async () => {
      const isValidStep = await formTrigger(fieldsToValidate);

      if (!isValidStep) return false;

      return true;
    },
    [formTrigger]
  );

  const formatAccessionDataToSubmit = ({
    address,
    company,
    ...data
  }: Omit<FormToAccessionFields, "terms">): CreateUserData => {
    const personType = data.energyTo === "RESIDENCIA" ? "PF" : "PJ";

    const comapanyInfo =
      personType === "PJ" && company
        ? {
            companyName: company?.name,
            addressInfo: { ...company?.address },
            documentInfo: [{ type: "CNPJ", value: company?.CNPJ }],
          }
        : undefined;

    return {
      personType,
      uc: data.uc,
      name: data.name,
      citizenship: data.nationality,
      rg: data.rg,
      email: data.email,
      phone: data.phone,
      occupation: data.occupation,
      civilstatus: data.civilStatus,
      billing: `${getOnlyNumbersOfCurrency(data.electricityBill)}`,
      documentInfo: [{ type: "CPF", value: data.cpf }],
      addressInfo: address,
      companyInfo: comapanyInfo,
    };
  };

  const submitAccession = async (data: FormToAccessionFields) => {
    try {
      const dataToCreateUser = formatAccessionDataToSubmit(data);

      const res = await usersRepository.createUser(dataToCreateUser);

      const resData = await res.json();

      if (!res.ok) {
        const errorMessage =
          resData.message ||
          "Ocorreu um erro ao tentar completar sua adesão, tente novamente ou entre com contato com a equipe SOL";

        //TODO: MAPEAR COMO O ERRO VEM DA API PARA MOSTRAR A MSG DA API
        chakraUseToast({
          title: "Erro!",
          status: "error",
          variant: "error",
          description: errorMessage,
        });

        return;
      }

      const createdUser = resData.user;

      await handleLogin({
        document: String(createdUser.documentInfo[0].value),
      });

      toastSuccessAdd();

      router.push("/cliente");
    } catch (e) {
      toastErrorAdd();
    }
  };

  const createContact = useCallback(async () => {
    const [email, name, phone] = formGetValues(["email", "name", "phone"]);

    const res = await salesforceRepository.createContact({
      email,
      name,
      phone,
    });

    if (!res.ok)
      console.error(
        "Ocorreu um erro ao tentar chamar /create-contact, contacte um administrador"
      );
  }, [formGetValues]);

  const verifyIfUserCanSubmitAccession = useCallback(async () => {
    const [email, name, electricityBill, zipCode] = formGetValues([
      "email",
      "name",
      "electricityBill",
      `${isLegalPerson ? "company." : ""}address.zipCode`,
    ]);

    const unformattedBilling = getOnlyNumbersOfCurrency(electricityBill);

    // não estamos utilizando um repository aqui pois é uma lambda criada apenas para isso, mesmo eu achando que faz mais sentido esse endpoint estar dentro do mesmo service que rola a adesão...
    const res = await customFetch(
      "https://nf2ponpyba.execute-api.us-east-1.amazonaws.com/dev/leads",
      {
        method: "POST",
        body: {
          email,
          name,
          zipCode,
          billing: unformattedBilling,
        },
      }
    );

    if (!res.ok) {
      toastErrorVerify();

      router.push("/");

      return;
    }

    const data = await res.json();

    if (!data.error) return;

    setCookies(
      "illegibleUserData",
      { email, name, electricityBill, zipCode },
      { expires: addDays(new Date(), 1) }
    );

    toastInfoVerify();

    onAccessionIsNotAvailable();
  }, [formGetValues, isLegalPerson, onAccessionIsNotAvailable]);

  return {
    formMethods,
    isLegalPerson,
    validateStep,
    createContact,
    verifyIfUserCanSubmitAccession,
    onSubmitAccession: formMethods.handleSubmit(submitAccession),
  };
};

export default useFormInStepsToAccession;
