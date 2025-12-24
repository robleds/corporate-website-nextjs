import { forwardRef } from "react";

import Select, { SelectProps } from "components/Select";

interface StepsSelectProps extends Omit<SelectProps, "label"> {
  label?: string;
}

const StepsSelect = forwardRef<HTMLSelectElement, StepsSelectProps>(
  ({ label, ...selectProps }, ref) => {
    return (
      <Select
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
          bgColor: "red",
          color: "white",
          _placeholder: { color: "white" },
        }}
        {...selectProps}
      />
    );
  }
);

export default StepsSelect;
