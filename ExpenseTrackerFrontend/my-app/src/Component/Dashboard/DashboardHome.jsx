import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
import axios from "axios";
import "./DashboardHome.css";
import { useEffect, useState, useMemo } from "react";

function DashboardHome() {
  const [budgetdata, setbudgetdata] = useState([]);
  const [userId, setuserId] = useState("");
  const [token, setToken] = useState("");

  useEffect(() => {
    const userid = localStorage.getItem("userid");
    const usertoken = localStorage.getItem("token");
    setuserId(userid);
    setToken(usertoken);
  }, []);

  useEffect(() => {
    if (!userId || !token) return;
    axios
      .get(`http://localhost:8080/api/budget/getAllBudget/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((res) => {
        setbudgetdata(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [userId, token]);

  const totalBudget = useMemo(() => {
    return budgetdata.reduce((acc, item) => acc + item.limitAmount, 0);
  }, [budgetdata]);

  const totalSpend = useMemo(() => {
    return budgetdata.reduce((acc, item) => acc + item.spentAmount, 0);
  }, [budgetdata]);

  const budgetCount = budgetdata.length;

  const chartData = useMemo(() => {
    return budgetdata.map((item) => ({
      name: item.category,
      totalSpend: item.spentAmount,
      amount: item.limitAmount,
    }));
  }, [budgetdata]);

  return (
    <Box sx={{ flexGrow: 1, p: 3, backgroundColor: "#fcfcfcff" }}>
      <Typography variant="h2" fontWeight="bold" gutterBottom>
        Hi, Bilal ✌️
      </Typography>
      <Typography sx={{ mb: 4, color: "text.secondary" }}>
        Here’s what happening with your money, Let's manage your expenses
      </Typography>

      <Grid className="infoContainer" container spacing={3} sx={{ mb: 4 }}>
        {[
          { title: "Total Budget", value: `PKR : ${totalBudget}` },
          { title: "Total Spend", value: `PKR : ${totalSpend}` },
          { title: "No. Of Budget", value: budgetCount },
        ].map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index} className="info">
            <Card
              sx={{
                p: 2,
                borderRadius: 4,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
            >
              <CardContent>
                <Typography variant="subtitle1" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} >
        <Grid item xs={12} lg={7} >
          <Card
            sx={{
              p: 3,
              borderRadius: 4,
              height: "70vh",
                 width: {
                   xs: "90vw",
                   sm: "90vw", 
                   md: "50vw",  
                },
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
            className="DashGraph"
            
            paddingLeft={"100px"}
          >
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }} >
              Activity
            </Typography>
            <Box sx={{ height: "100%" }} className="graph">
              <ResponsiveContainer  width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(238, 242, 255, 0.6)" }}
                    contentStyle={{
                      borderRadius: "12px",
                      borderColor: "#e2e8f0",
                    }}
                  />
                  <Legend iconType="circle" />
                  <Bar
                    dataKey="totalSpend"
                    stackId="a"
                    fill="#4f46e5"
                    radius={[0, 0, 6, 6]}
                    barSize={35}
                  />
                  <Bar
                    dataKey="amount"
                    stackId="a"
                    fill="#c7d2fe"
                    radius={[6, 6, 0, 0]}
                    barSize={35}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Card
            className="DashCard"
            sx={{
              p: 3,
              borderRadius: 4,
              height: "70vh",
              width: "120%",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
               width: {
                   xs: "90vw",
                   sm: "90vw", 
                   md: "20vw",  
                },
            }}
            
          >
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
              Latest Budgets
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                maxHeight: "100%",
                overflowY: "auto",
                paddingBottom:'50px'
              }}
            >
              {budgetdata.map((budget) => (
                <Box key={budget._id} >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2}}>
                      <Box>
                        <Typography fontWeight="bold">
                          {budget.category}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="h6" fontWeight="bold">
                      {budget.limitAmount} PKR
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={(budget.spentAmount / budget.limitAmount) * 100}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      [`& .MuiLinearProgress-bar`]: {
                        backgroundColor: "#4f46e5",
                      },
                      backgroundColor: "#e0e7ff",
                    }}
                  />
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mt: 0.5,
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {budget.spentAmount} PKR Spent
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {budget.limitAmount - budget.spentAmount} PKR Remaining
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default DashboardHome;
