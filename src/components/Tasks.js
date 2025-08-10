import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

// ICONS IMPORT //
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import DoneIcon from "@mui/icons-material/Done";
import EditIcon from "@mui/icons-material/Edit";
// ICONS IMPORT //

// Dialog IMPORT //
import { useToast } from "../contexts/ToastContext";
import { useTodosDispatch } from "../contexts/TodosContext";

export default function Tasks({ todo, handelDeleteTask, handelUpdateTask,darkMode }) {
  const dispatch = useTodosDispatch();
  const { showHideToast } = useToast();
  function handelCheckClick() {
    dispatch({ type: "done", payload: todo });
    showHideToast("Task Has Been Updated", "success");
  }

  function showDeleteDialog(todo) {
    handelDeleteTask(todo);
  }

  function showEditDialog(todo) {
    handelUpdateTask(todo);
  }

  return (
    <>
      <Card
        sx={{ minWidth: 275 }}
        style={{ marginTop: "20px" }}
        className="tasksCard"
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={7}>
              <Typography
                variant="h5"
                component="div"
                style={{
                  textAlign: "left",
                  color: darkMode === true ? "white":"black",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                component="div"
                style={{
                  textAlign: "left",
                  color:  darkMode === true ? "white":"black",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={5}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              {/* DELETE TASK BUTTON */}
              <IconButton
                onClick={() => {
                  showDeleteDialog(todo);
                }}
                className="button-icons"
                aria-label="delete"
                sx={{
                  color: "red",
                  background: "white",
                  border: "3px solid red",
                  borderRadius: "15px",
                }}
              >
                <DeleteIcon />
              </IconButton>
              {/* END OF DELETE TASK BUTTON */}

              {/* EDIT TASK BUTTON */}
              <IconButton
                onClick={() => {
                  showEditDialog(todo);
                }}
                className="button-icons"
                aria-label="Edit"
                sx={{
                  color: "blue",
                  background: "white",
                  border: "3px solid blue",
                  borderRadius: "15px",
                }}
              >
                <EditIcon />
              </IconButton>
              {/* END OF EDIT TASK BUTTON */}

              {/* CHECK TASK BUTTON */}
              <IconButton
                onClick={() => {
                  handelCheckClick(todo.id);
                }}
                className="button-icons"
                aria-label="Check"
                sx={{
                  color: todo.isCompleted ? "white" : "green",
                  background: todo.isCompleted ? "green" : "white",
                  border: "3px solid green",
                  borderRadius: "15px",
                }}
              >
                <DoneIcon />
              </IconButton>
              {/*END OF  CHECK TASK BUTTON */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
