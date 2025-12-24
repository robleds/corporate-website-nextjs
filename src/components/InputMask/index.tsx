import React, { ChangeEventHandler, forwardRef } from "react";
import { UseFormRegisterReturn, UseFormSetValue } from "react-hook-form";

import useInputMask, { UseInputMaskProps } from "./hooks/useInputMask";

export type OnChange = ChangeEventHandler<HTMLInputElement>;

interface InputMaskProps
  extends Pick<UseInputMaskProps, "getMask">,
    Omit<UseFormRegisterReturn, "ref"> {
  children: React.ReactNode;
  setValue: UseFormSetValue<any>;
}

/**
 * This is the InputMask Component
 * @param getMask This is the param to InputMask get the mask to use in value
 * @param setValue This is the param to InputMask set masked value in react-hook-form
 */
const InputMask = forwardRef<HTMLInputElement, InputMaskProps>(
  ({ children, getMask, setValue, onChange, ...inputProps }, ref) => {
    const { handleOnChange } = useInputMask({
      getMask,
      setValue: (val) => setValue(inputProps.name, val),
    });

    const childrenWithProps = React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return React.cloneElement(child, {
          ref,
          onChange: handleOnChange,
          ...inputProps,
        });
      }

      return child;
    });

    return <>{childrenWithProps}</>;
  }
);

export default InputMask;
