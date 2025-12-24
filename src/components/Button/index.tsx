import {
  Button as ChakraButton,
  ButtonProps as ChakraButtonProps,
} from "@chakra-ui/react";

type ButtonProps = ChakraButtonProps;

const Button = ({ children, ...chakraButtonProps }: ButtonProps) => {
  return (
    <ChakraButton _focus={{}} {...chakraButtonProps}>
      {children}
    </ChakraButton>
  );
};

export default Button;
