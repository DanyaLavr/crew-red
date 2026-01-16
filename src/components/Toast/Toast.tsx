import { createPortal } from "react-dom";
import css from "./toasts.module.css";
import { useEffect, useState } from "react";
type TMessage = "success" | "error";
type TAnimation = "fade" | "slide";
interface IToast {
  id: string;
  message: string;
  time: number;
  animation: TAnimation;
  type: TMessage;
}
interface IProps {
  toast: IToast;
  index: number;
  setToasts: React.Dispatch<React.SetStateAction<IToast[]>>;
}

const Toast = ({ toast, index, setToasts }: IProps) => {
  const { id, message, time, animation, type } = toast;
  useEffect(() => {
    setTimeout(
      () => setToasts((prev) => prev.filter((elem) => elem.id !== id)),
      time
    );
  }, []);
  return createPortal(
    <div
      key={id}
      className={`${css.toast} ${css[animation]} ${
        type === "success" ? css.success : type === "error" ? css.error : ""
      }`}
      style={{ bottom: `${20 * index * 3}px` }}
    >
      <div className={css.content}>
        <span className={css.message}>{message}</span>
        <button
          onClick={() =>
            setToasts((prev) => prev.filter((elem) => elem.id !== id))
          }
          className={css.closeButton}
        >
          ×
        </button>
      </div>
    </div>,
    document.getElementById("toasts-root")!
  );
};

const ToastsContainer = () => {
  const [toasts, setToasts] = useState<IToast[]>([
    {
      id: "1",
      message: "Success message",
      time: 5000,
      animation: "fade",
      type: "success",
    },
    {
      id: "2",
      message: "Error message",
      time: 8000,
      animation: "slide",
      type: "error",
    },
  ]);
  return (
    <>
      {toasts.map((elem, idx) => (
        <Toast key={elem.id} toast={elem} index={idx} setToasts={setToasts} />
      ))}
    </>
  );
};

export default ToastsContainer;
