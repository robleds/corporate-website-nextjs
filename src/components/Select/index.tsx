import { forwardRef } from "react";

import {
  FormControl,
  FormControlProps,
  FormLabel,
  FormLabelProps,
  Select as ChakraSelect,
  SelectProps as ChakraSelectProps,
} from "@chakra-ui/react";

import RenderIf from "components/RenderIf";

interface Options {
  value: string;
  label: string;
}

export interface SelectProps extends ChakraSelectProps {
  options: Options[];

  label?: Omit<FormLabelProps, "size">;
  wrapperProps?: FormControlProps;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, label, wrapperProps, ...chakraSelectProps }, ref) => {
    return (
      <FormControl {...wrapperProps}>
        <RenderIf condition={!!label}>
          <FormLabel
            minInlineSize="fit-content"
            size={chakraSelectProps.size}
            {...label}
          />
        </RenderIf>

        <ChakraSelect
          ref={ref}
          _focus={{}}
          _invalid={{ border: "2px solid red" }}
          {...chakraSelectProps}
        >
          {options.map((option, idx) => (
            <option key={idx} value={option.value}>
              {option.label}
            </option>
          ))}
        </ChakraSelect>
      </FormControl>
    );
  }
);

export default Select;
