import { useRef, useState } from "react";

type TType = "number" | "password" | "text";
interface IProps {
  type: TType;
  clearible?: boolean;
}
const Input = ({ type, clearible }: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isShowPassword, setIsShowPassword] = useState(false);
  return (
    <div className="flex gap-1">
      <input
        ref={inputRef}
        type={type === "password" && isShowPassword ? "text" : type}
      />
      <div className="flex gap-2">
        {type === "password" && (
          <button onClick={() => setIsShowPassword((prev) => !prev)}>
            open
          </button>
        )}
        {clearible && (
          <button
            onClick={() => inputRef.current && (inputRef.current.value = "")}
          >
            X
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
