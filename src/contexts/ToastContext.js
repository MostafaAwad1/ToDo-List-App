import { createContext, useContext, useState } from "react";
import MySnackBar from "../components/MySnackBar";
const ToastContext = createContext({});
export function ToastProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [color, setColor] = useState("");

  function showHideToast(message, color) {
    setOpen(true);
    setMessage(message);
    setColor(color);
    setTimeout(() => {
      setOpen(false);
    }, 3000);
  }

  return (
    <ToastContext.Provider value={{ showHideToast }}>
      <MySnackBar open={open} massage={message} color={color} />
      {children}
    </ToastContext.Provider>
  );
}
export const useToast = function () {
  return useContext(ToastContext);
};
