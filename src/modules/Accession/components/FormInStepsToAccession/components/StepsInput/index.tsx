import { forwardRef } from "react";

import Input, { InputProps } from "components/Input";

interface StepsInputProps extends Omit<InputProps, "label"> {
  label?: React.ReactNode;
}

const StepsInput = forwardRef<HTMLInputElement, StepsInputProps>(
  ({ label, ...inputProps }, ref) => {
    return (
      <Input
        ref={ref}
        bgColor="white"
        borderRadius="full"
        border="1px solid black !important"
        label={{
          children: label,
          color: "white",
          fontSize: "18px",
        }}
        _invalid={{
          bgColor: "red !important",
          color: "white",
          _placeholder: { color: "white" },
        }}
        {...inputProps}
      />
    );
  }
);

export default StepsInput;
