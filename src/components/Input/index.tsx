import { forwardRef } from "react";

import {
  FormLabel,
  FormControl,
  FormLabelProps,
  Input as ChakraInput,
  InputProps as ChakraInputProps,
  FormControlProps,
  InputGroup,
  InputElementProps,
  InputRightElement,
  FormHelperText,
} from "@chakra-ui/react";

import RenderIf from "components/RenderIf";

export interface InputProps extends ChakraInputProps {
  label?: Omit<FormLabelProps, "size">;
  wrapperProps?: FormControlProps;
  rightElement?: InputElementProps;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, wrapperProps, rightElement, helperText, ...chakraInputProps },
    ref
  ) => {
    return (
      <FormControl {...wrapperProps}>
        <RenderIf condition={!!label}>
          <FormLabel
            minInlineSize="fit-content"
            size={chakraInputProps.size}
            {...label}
          />
        </RenderIf>

        <InputGroup>
          <ChakraInput
            ref={ref}
            _focus={{}}
            {...chakraInputProps}
            id={label?.htmlFor ?? chakraInputProps.id}
          />

          <RenderIf condition={!!rightElement}>
            <InputRightElement {...rightElement} />
          </RenderIf>
        </InputGroup>

        <RenderIf condition={!!helperText}>
          <FormHelperText color="red">{helperText}</FormHelperText>
        </RenderIf>
      </FormControl>
    );
  }
);

export default Input;
