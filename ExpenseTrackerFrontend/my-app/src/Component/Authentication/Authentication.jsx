import { useState  } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
} from "@mui/material";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { useSnackbar } from 'notistack';


function Authentication() {
  
    const { enqueueSnackbar } = useSnackbar();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    forLogin:isLogin
  });

  const Navigate = useNavigate();



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSend = {
         ...formData,
         forLogin:isLogin
    }
    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log(isLogin ? "Login Data:" : "Signup Data:", dataToSend);

      if(isLogin){
          axios.post('http://localhost:8080/api/auth/login' , dataToSend)
          .then((response)=>{
                 localStorage.setItem('token' , response.data.token)
                 localStorage.setItem('userid' , response.data.userid)
                 Navigate('/')
                 
          })
          .catch((error)=>{
              console.log(error)
          })
      }else{
          axios.post('http://localhost:8080/api/auth/register' , dataToSend)
           .then((response)=>{
             if(response.data.success){
                enqueueSnackbar("Account Created!", { variant: "success" });
             }
          })
          .catch((error)=>{
              console.log(error)
          })
      }


  };






  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 3,
          boxShadow: 3,
          borderRadius: 2,
          backgroundColor: "white",
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          {isLogin ? "Log In" : "Sign Up"}
        </Typography>

        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <TextField
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />

          <TextField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />

          {!isLogin && (
            <TextField
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
          )}

          <Button
            type="submit"
            variant="contained"
            color="success"
            fullWidth
            sx={{ mt: 2, height: "50px" }}
          >
            {isLogin ? "Login" : "Sign Up"}
          </Button>
        </form>

        <Typography sx={{ mt: 2 }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <Button
            variant="text"
            onClick={() => setIsLogin(!isLogin)}
            sx={{ textTransform: "none" }}
          >
            {isLogin ? "Sign Up" : "Log In"}
          </Button>
        </Typography>
      </Box>
    </Container>
  );
}

export default Authentication;
