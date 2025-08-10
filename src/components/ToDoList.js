import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import AssignmentIcon from "@mui/icons-material/Assignment";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PauseCircleOutlineRoundedIcon from "@mui/icons-material/PauseCircleOutlineRounded";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";
import Tasks from "./Tasks";
import TextField from "@mui/material/TextField";
import AddTaskRoundedIcon from "@mui/icons-material/AddTaskRounded";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import IconButton from "@mui/material/IconButton";

import { useState, useEffect, useMemo } from "react";
import { useToast } from "../contexts/ToastContext";
// DIALOGS
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import { useTodos } from "../contexts/TodosContext";
import { useTodosDispatch } from "../contexts/TodosContext";
export default function ToDoList({ darkMode, setDarkMode }) {
  const todos = useTodos();
  const dispatch = useTodosDispatch();
  const [textInput, setTextInput] = useState("");
  const [detailsInput, setDetailsInput] = useState("");
  const [todoDisplayShow, setTodoDisplayShow] = useState("all");

  function handleTaskAdd() {
    dispatch({
      type: "added",
      payload: {
        title: textInput,
        details: detailsInput,
      },
    });
    setTextInput(""); // Clear Task input after adding
    setDetailsInput(""); // Clear Details input after adding
    showHideToast("Task Has Been Added", "success");
  }

  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  const completedTasks = useMemo(() => {
    return todos.filter((t) => t.isCompleted);
  }, [todos]);

  const pendingTasks = useMemo(() => {
    return todos.filter((t) => !t.isCompleted);
  }, [todos]);

  let todoBeRender = todos;
  if (todoDisplayShow === "completed") {
    todoBeRender = completedTasks;
  } else if (todoDisplayShow === "pending") {
    todoBeRender = pendingTasks;
  } else {
    todoBeRender = todos;
  }

  //  DELETE DIALOG LOGIC //
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deletedTodos, setDeletedTodos] = useState("");

  function handelDeleteTask(todo) {
    setDeletedTodos(todo);
    setShowDeleteDialog(true);
  }
  function handelDeleteDialogClose() {
    setShowDeleteDialog(false);
  }
  function handelDeleteConfirm() {
    // return true of false
    // if true it will return the element
    // if false it it will not return and filter it (Delete the Element)
    dispatch({ type: "deleted", payload: deletedTodos });
    setShowDeleteDialog(false);
    showHideToast("Task Has Been Deleted", "error");
  }

  // ~~DELETE DIALOG LOGIC~~~ //

  // Update TODO DIALOGS //
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [editTodos, setEditTodos] = useState("");

  function handelUpdateShowDialog(todo) {
    setEditTodos(todo);
    setShowUpdateDialog(true);
  }

  function handelUpdateCloseDialog() {
    setShowUpdateDialog(false);
  }

  function handelUpdateConfirm() {
    dispatch({ type: "update", payload: editTodos });
    setShowUpdateDialog(false);
    showHideToast("Task Has Been Edited", "primary");
  }
  // Update TODO DIALOGS //
  const { showHideToast } = useToast();

  function handelDarkMode() {
    if (darkMode === false) {
      setDarkMode(true);
    } else {
      setDarkMode(false);
    }
  }

  return (
    <>
      {/* UPDATA DIALOG MODAL */}
      <Dialog
        open={showUpdateDialog}
        onClose={handelUpdateCloseDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "black" }}>
          Edit Task - {editTodos.title} ?
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="title"
            label="Task Title"
            type="text"
            fullWidth
            variant="standard"
            value={editTodos.title}
            onChange={(e) => {
              setEditTodos({ ...editTodos, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="details"
            label="Task Details"
            type="text"
            fullWidth
            variant="standard"
            value={editTodos.details}
            onChange={(e) => {
              setEditTodos({ ...editTodos, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handelUpdateCloseDialog}>Dismiss</Button>
          <Button
            onClick={handelUpdateConfirm}
            autoFocus
            sx={{ color: "blue" }}
          >
            Edit
          </Button>
        </DialogActions>
      </Dialog>
      {/* UPDATE DIALOG MODAL */}
      {/* Delete Model */}
      <Dialog
        onClose={handelDeleteDialogClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "red" }}>
          Deleting - {deletedTodos.title} ?
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            id="alert-dialog-description"
            sx={{ fontSize: "18px" }}
          >
            You cannot undo the deletion once it is completed.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              handelDeleteDialogClose();
            }}
            sx={{ color: "blue" }}
          >
            Dismiss
          </Button>
          <Button
            onClick={() => handelDeleteConfirm()}
            autoFocus
            sx={{ color: "red" }}
          >
            Yes,Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/* Delete Model */}

      <Container maxWidth="sm" style={{ minWidth: "400px" }}>
        <Card
          sx={{
            minWidth: 100,
            maxHeight: "80vh", // or use media queries for responsive height
            overflowY: "auto",
            boxShadow: "0px 0px 6px rgba(0,0,0,0.3) !important",
            borderRadius: "20px",
          }}
        >
          <CardContent>
            {/* HEADER OF APP */}
            <Typography
              variant="h3"
              component="div"
              style={{
                marginBottom: "10px",
                color: darkMode === true ? "white" : "black",
              }}
            >
              <AssignmentIcon style={{ fontSize: "40px", color: "#ff4569" }} />{" "}
              ToDoList
              <IconButton aria-label="change" color="primary">
                <DarkModeIcon
                  sx={{
                    fontSize: "40px",
                    color: darkMode === true ? "white" : "black",
                    position: "absolute",
                    left: "100px",
                  }}
                  onClick={handelDarkMode}
                />
              </IconButton>
            </Typography>
            {/* END OF HEADER OF APP */}

            <Divider />

            {/*STATUS BUTTONS  */}
            <ToggleButtonGroup
              color="primary"
              value={todoDisplayShow}
              exclusive
              onChange={(e) => {
                setTodoDisplayShow(e.target.value);
              }}
              aria-label="Platform"
              style={{ marginTop: "20px" }}
            >
              <ToggleButton
                value="all"
                sx={{
                  backgroundColor: "#c3d1f3af",
                  color: "black",
                  borderRadius: "40px",
                }}
              >
                <ChecklistRoundedIcon
                  style={{
                    fontSize: "28px",
                    color: "blue",
                    padding: "0 10px",
                    textAlign: "center",
                  }}
                />
                All
              </ToggleButton>
              <ToggleButton
                value="pending"
                sx={{ backgroundColor: "#f6c7c7b3", color: "black" }}
              >
                <PauseCircleOutlineRoundedIcon
                  style={{ fontSize: "28px", color: "red" }}
                />
                Pending
              </ToggleButton>

              <ToggleButton
                value="completed"
                sx={{
                  backgroundColor: "#b9f9b9bf",
                  color: "black",
                  borderRadius: "40px",
                }}
              >
                <TaskAltIcon style={{ fontSize: "28px", color: "green" }} />{" "}
                Completed
              </ToggleButton>
            </ToggleButtonGroup>
            {/*END OF STATUS BUTTONS  */}

            {/* TASKS OF APP */}
            {todoBeRender.map((task) => {
              return (
                <div key={task.id}>
                  {" "}
                  <Tasks
                    todo={task}
                    handelDeleteTask={handelDeleteTask}
                    handelUpdateTask={handelUpdateShowDialog}
                    darkMode={darkMode}
                  />{" "}
                </div>
              );
            })}
            {/* END OF TASKS OF APP */}
            <TextField
              id="outlined-textarea"
              label="Write Your Task"
              multiline
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              sx={{
                width: "48%",
                mt: "30px",
                mr: "2%",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "20px",
                  backgroundColor: "#f9f9f9",
                  color: "black", // نص داخل الحقل
                  "& fieldset": {
                    borderColor: "#ccc",
                  },
                  "&:hover fieldset": {
                    borderColor: "#888",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#1976d2",
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "#666", // لون التسمية label
                },
                "& .Mui-focused .MuiInputLabel-root": {
                  color: "#1976d2", // label عند التركيز
                },
              }}
            />
            {textInput.trim() === "" ? (
              ""
            ) : (
              <TextField
                id="outlined-textarea"
                label="Write Your Task Details"
                multiline
                value={detailsInput}
                onChange={(e) => {
                  setDetailsInput(e.target.value);
                }}
                sx={{
                  width: "48%",
                  mt: "30px",
                  height: "20px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "20px",
                    backgroundColor: "#f9f9f9",
                    color: "black", // نص داخل الحقل
                    "& fieldset": {
                      borderColor: "#ccc",
                    },
                    "&:hover fieldset": {
                      borderColor: "#888",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#1976d2",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "#666", // لون التسمية label
                  },
                  "& .Mui-focused .MuiInputLabel-root": {
                    color: "#1976d2", // label عند التركيز
                  },
                }}
              />
            )}

            <Button
              className="addBtn"
              variant="contained"
              color="primary"
              endIcon={<AddTaskRoundedIcon />}
              onClick={() => {
                handleTaskAdd();
              }}
              disabled={textInput.length === 0 ? true : false}
            >
              Add Task
            </Button>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
