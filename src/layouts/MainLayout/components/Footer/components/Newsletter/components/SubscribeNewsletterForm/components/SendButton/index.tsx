import Button from "components/Button";

interface SendButtonProps {
  isLoading: boolean;
}

const SendButton = ({ isLoading }: SendButtonProps) => {
  return (
    <Button
      isLoading={isLoading}
      type="submit"
      color="white"
      borderWidth="2px"
      borderColor="white"
      borderRadius="full"
      backgroundColor="primary"
    >
      Enviar
    </Button>
  );
};

export default SendButton;
