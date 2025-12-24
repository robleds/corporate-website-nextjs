interface CreateDocument {
  type: string;
  value: string;
}

export interface CreateAddress {
  zipCode: string;
  street: string;
  number: string;
  city: string;
  state: string;
  province?: string;
  complement?: string;
}

interface CreateCompany {
  companyName: string;
  documentInfo: CreateDocument[];
  addressInfo: CreateAddress;
}

export type CivilStatus =
  | "Solteiro(a)"
  | "Casado(a)"
  | "Divorciado(a)"
  | "Separado(a)"
  | "Viuvo(a)";

export interface CreateUserData {
  uc: number;
  rg: string;
  citizenship: string;
  email: string;
  name: string;
  phone: string;
  billing: string;
  personType: string;
  civilstatus: CivilStatus;
  addressInfo: CreateAddress;
  documentInfo: CreateDocument[];
  occupation?: string;
  companyInfo?: CreateCompany;
}

export interface LoginData {
  document: string;
}

export interface LoginResponse {
  id: number;
  name: string;
}
