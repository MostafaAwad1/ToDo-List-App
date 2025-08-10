import "./App.css";
import ToDoList from "./components/ToDoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ToastProvider } from "./contexts/ToastContext";
import TodosProvider from "./contexts/TodosContext";
import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const theme = createTheme({
    typography: {
      fontFamily: "Cairo",
    },
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#28d1ddff",
      },
    },
  });
  return (
    <div
      style={{ backgroundColor: darkMode === true ? "#292727e4" : "#eee" }}
      className="App"
    >
      <TodosProvider>
        <ToastProvider>
          <ThemeProvider theme={theme}>
            <ToDoList darkMode={darkMode} setDarkMode={setDarkMode} />
          </ThemeProvider>
        </ToastProvider>
      </TodosProvider>
    </div>
  );
}

export default App;
