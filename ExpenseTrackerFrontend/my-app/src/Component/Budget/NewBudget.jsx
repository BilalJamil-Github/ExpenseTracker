import './NewBudget.css';
import {
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
} from "@mui/material";
import axios from 'axios';
import { useState , useEffect} from 'react';

function NewBudget({ setOpenCreate , setreload, reload }) {
  const [budgetData, setBudgetData] = useState({
    category: "",
    limitAmount: "",
    userId: "",
    month:""
  });

  const [token, setToken] = useState("");

  useEffect(() => {
    let userid = localStorage.getItem("userid");
    let token = localStorage.getItem("token");

    setBudgetData((prev) => ({
      ...prev,
      userId: userid || "",
    }));
    setToken(token || "");
  }, []);

  const handleChange = (e) => {
    setBudgetData({
      ...budgetData,
      [e.target.name]: e.target.value,
    });
  };

  const AddNewBudget = () => {
    axios
      .post(
        "http://localhost:8080/api/budget/postBudget",
        budgetData, 
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        console.log(res.data);
        setOpenCreate(false); 
        setreload(!reload)
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <Box
      id="main_div_budget"
      display="flex"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
    >
      <Card sx={{ width: "100%", maxWidth: 400, borderRadius: 3, boxShadow: 5 }}>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            Add New Budget
          </Typography>

          <form style={{ marginTop: "1rem" }}>
            <TextField
              label="Budget Category"
              name="category"
              value={budgetData.category}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              label="Budget Limit Amount"
              type="number"
              name="limitAmount"   
              value={budgetData.limitAmount}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              label="Budget Date"
              type="month"
              name="month"   
              value={budgetData.month}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />

            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2, borderRadius: 2, textTransform: "none" }}
              onClick={AddNewBudget}
            >
              Add Budget
            </Button>

            <Button
              variant="contained"
              color="error"
              fullWidth
              sx={{ mt: 2, borderRadius: 2, textTransform: "none" }}
              onClick={() => setOpenCreate(false)}
            >
              Close
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default NewBudget;
