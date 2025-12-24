interface CommonStepsProps {
  validateFields: () => Promise<boolean>;

  onSuccessValidate?: () => any;
}

export default CommonStepsProps;
