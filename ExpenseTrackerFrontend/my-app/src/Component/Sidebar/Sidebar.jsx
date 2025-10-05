import * as React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  Typography,
  CssBaseline,
  Box,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import { MdDashboard } from "react-icons/md";

const drawerWidth = 240;

function Sidebar() {
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            border: "none",
            boxShadow: "2px 0 4px -1px rgba(54, 54, 54, 0.3)",
          },
        }}
      >
        <Box
          sx={{
            bgcolor: "white",
            color: "black",
            p: 2,
            textAlign: "center",
          }}
        >
          <NavLink style={{ textDecoration: "none", color: "black" }}>
            <Typography variant="h6" noWrap>
              <MdDashboard /> My Dashboard
            </Typography>
          </NavLink>
        </Box>

        <List>
          {[
            { link: "", text: "DashBoard" , logout : ()=>{}},
            { link: "budget", text: "Budget" ,logout : ()=>{} },
            { link: "expenses", text: "Expenses" , logout : ()=>{}},
            { link: "/", text: "LogOut" ,logout : ()=>{localStorage.clear()}}, 
          ].map((item) => (
            <ListItem key={item.text}>
              <NavLink
                className="link"
                to={item.link}
                style={{ textDecoration: "none", width: "100%" }}
              >
                <ListItemText
                  primary={item.text}
                  sx={{ pl: 2, color: "black" }}
                />
              </NavLink>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}

export default Sidebar;
