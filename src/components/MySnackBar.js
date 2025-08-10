import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function MySnackBar({ open, massage, color }) {
  return (
    <div>
      <Snackbar open={open}>
        <Alert severity={color} variant="filled" sx={{ width: "100%" }}>
          {massage}
        </Alert>
      </Snackbar>
    </div>
  );
}
