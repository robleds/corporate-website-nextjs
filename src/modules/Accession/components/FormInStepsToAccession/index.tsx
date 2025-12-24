import { FormProvider } from "react-hook-form";

import CompanyStep from "./components/_steps/CompanyStep";
import InitialStep from "./components/_steps/InitialStep";
import LastStep from "./components/_steps/LastStep";
import SecondStep from "./components/_steps/SecondStep";
import ThirdStep from "./components/_steps/ThirdStep";
import FormStepMagicWrapper from "./components/FormStepMagicHandler";

import useFormInStepsToAccession, {
  UseFormInStepsToAccessionProps,
} from "./hooks/useFormInStepsToAccession";
// TODO: REMOVER USO DO RenderIf NO PROJETO

type FormInStepsToAccessionProps = Pick<
  UseFormInStepsToAccessionProps,
  "onAccessionIsNotAvailable"
>;

const FormInStepsToAccession = ({
  onAccessionIsNotAvailable,
}: FormInStepsToAccessionProps) => {
  const {
    formMethods,
    isLegalPerson,
    validateStep,
    createContact,
    onSubmitAccession,
    verifyIfUserCanSubmitAccession,
  } = useFormInStepsToAccession({ onAccessionIsNotAvailable });

  return (
    <FormProvider {...formMethods}>
      <form id="GTM-form-portabilidade" onSubmit={onSubmitAccession}>
        <FormStepMagicWrapper isSubmitting={formMethods.formState.isSubmitting}>
          <InitialStep
            validateFields={validateStep([
              "name",
              "email",
              "termsFirstStep",
              "phone",
            ])}
            onSuccessValidate={createContact}
          />

          <SecondStep
            isLegalPerson={isLegalPerson}
            onSuccessValidate={verifyIfUserCanSubmitAccession}
            validateFields={validateStep([
              "electricityBill",
              `${isLegalPerson ? "company." : ""}address.zipCode`,
              "uc",
            ])}
          />

          {isLegalPerson && (
            <CompanyStep
              validateFields={validateStep([
                "company.CNPJ",
                "company.email",
                "company.name",
                "company.phone",
                "company.address.zipCode",
                "company.address.city",
                "company.address.state",
                "company.address.number",
                "company.address.street",
                "company.address.province",
                "company.address.complement",
              ])}
            />
          )}

          <ThirdStep
            isLegalPerson={isLegalPerson}
            validateFields={validateStep([
              "email",
              "cpf",
              "rg",
              "nationality",
              "civilStatus",
              "occupation",
              "address.zipCode",
              "address.street",
              "address.number",
              "address.complement",
              "address.province",
              "address.city",
              "address.state",
            ])}
          />

          <LastStep />
        </FormStepMagicWrapper>
      </form>
    </FormProvider>
  );
};

export default FormInStepsToAccession;
