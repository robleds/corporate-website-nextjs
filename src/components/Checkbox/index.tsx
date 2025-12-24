import { forwardRef } from "react";

import {
  Checkbox as ChakraCheckbox,
  CheckboxProps as ChakraCheckboxProps,
} from "@chakra-ui/react";

interface CheckboxProps extends ChakraCheckboxProps {
  children: string | JSX.Element | any;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ children, ...crakraCheckboxProps }, ref) => {
    return (
      <ChakraCheckbox {...crakraCheckboxProps} ref={ref}>
        {children}
      </ChakraCheckbox>
    );
  }
);

export default Checkbox;
