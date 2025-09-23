import { forwardRef, type ComponentPropsWithoutRef } from "react";

type InputProps = {
  id: string;
  label: string;
} & ComponentPropsWithoutRef<"input">;
// The above will give you an object with all the default props
// of the input element

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, id, ...props },
  ref
) {
  return (
    <p>
      <label htmlFor={id}> {label}</label>
      <input id={id} name={id} {...props} ref={ref} />
    </p>
  );
});
export default Input;
