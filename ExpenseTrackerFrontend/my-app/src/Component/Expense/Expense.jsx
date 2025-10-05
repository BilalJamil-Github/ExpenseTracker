import './Expense.css';
import Button from '@mui/material/Button';
import { NavLink } from 'react-router-dom';
import { useState , useEffect , useMemo } from 'react';
import axios from 'axios';
import { useSnackbar } from 'notistack';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

function Expense() {

  const { enqueueSnackbar } = useSnackbar();
  let [latestExpense , setlatestExpense] = useState([]);
  const [userId , setuserId] = useState("");
  const [token , setToken] = useState("");
  const [displayExpenses, setDisplayExpenses] = useState([]);
  const [budgets , setbudgets] = useState([])
  const [categories , setcategories] = useState([]);
  const [reload, setReload] = useState(false);

  useEffect(()=>{
      let userid = localStorage.getItem('userid');
      let token = localStorage.getItem('token');
      setuserId(userid);
      setToken(token)
  }, [])

    useEffect(()=>{
      axios.get(`http://localhost:8080/api/budget/getAllBudget/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }).then((res)=>{
          console.log(res.data)
          setbudgets(res.data)
        }).catch((err)=>{
          console.log(err)
        })
  }, [token])

  const [expense , setExpense] = useState({
        title : "",
        category: "",
        amount : 23,
        date: new Date(),
  });

  const handleChange = (e)=>{
      const {name , value} = e.target;
      setExpense({...expense , [ name ] : name === "amount" ? Number(value) : value })
  }

  const AddNewExpense = ()=>{
    axios.post('http://localhost:8080/api/expense/postExpense' , expense , {
          headers:{
            Authorization : `Bearer ${token}`,
            "Content-Type" : "application/json"
          }
    }).then((res)=>{
      console.log("Expense Response = " , res)
      if(res.status === 200){
            enqueueSnackbar("Expense added successfully!", { variant: "success" });
            console.log("resss = ",res)
            budgetDetection(res.data.category , res.data.amount)
            setReload(prev => !prev);
      }
    }).catch((err)=>{
        console.log(err)
    })
  }
 

  const budgetDetection = (category , amount)=>{
    console.log("Category = " , category , " Amount = " , amount , " userId = " , userId)
         axios.post(`http://localhost:8080/api/budget/updateBudgetLimit/${userId}` , {category, amount} , 
          {
            headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
          }).then((res)=>{
             console.log("res = ",res)
          }).catch((err)=>{
            console.log("err = " , err)
          })
  }




  useEffect(() => {
    if (userId && token) {
      axios.get(`http://localhost:8080/api/expense/getAllExpense/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      })
      .then((res) => {
        if (res.status === 200) {
          enqueueSnackbar("Expenses Fetched Successfully", { variant: "success" });
          setlatestExpense(res.data)
        }
      })
      .catch((err) => {
        console.error(err);
        enqueueSnackbar("Failed to fetch expenses", { variant: "error" });
      });
    }
  }, [userId, token , reload]);



  useEffect(()=>{
    if(!latestExpense || latestExpense.length === 0) return;
    const sorted = [...latestExpense].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
    const today = new Date();
    const todayExpenses = sorted.filter((expense)=>{
        const expenseDate = new Date(expense.date);
        return (
            expenseDate.getDate() === today.getDate() &&
             expenseDate.getMonth() === today.getMonth() &&
              expenseDate.getFullYear() === today.getFullYear() 
        )
    })

      if (todayExpenses.length > 0) {
      setDisplayExpenses(todayExpenses);
    } else {
      setDisplayExpenses([sorted[0]]);
    }
  }, [latestExpense])

  const MonthlyExpenses = useMemo(()=>{
    const currentMonth = (new Date().getMonth());
    const currentYear = new Date().getFullYear();
    console.log(currentMonth , currentYear , new Date())
    return latestExpense.filter((expense)=>{
        const expenseDate = new Date(expense.date);
        return (
          expenseDate.getMonth() === currentMonth &&
          expenseDate.getFullYear() === currentYear
        );
    }).reduce((sum, expense) => sum + expense.amount, 0);
  } , [latestExpense]);


  const MonthlyItem = useMemo(()=>{
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    return latestExpense.filter((expense)=>{
        const expenseDate = new Date(expense.date);
        return (
          expenseDate.getMonth() === currentMonth &&
          expenseDate.getFullYear() === currentYear
        );
    })
  }, [latestExpense]);

  const monthlyBudget = useMemo(()=>{
      return budgets.reduce((sum , budget)=> sum + budget.limitAmount ,0)
  });
  const percentage = Math.min((MonthlyExpenses / monthlyBudget) * 100, 100);

  return (
    <div id="expense_main_div">
      <div id="expense_header">
        <h1 id="expense_heading">My Expenses</h1>
        <div id="expense_button_holder">
          <NavLink  to="expenseView">
              <Button variant="contained" color="success" >View All Expense</Button>
          </NavLink>
        </div>
      </div>

      <div id="expense_two_boxes">
        <div className="expense_box">
          <div id="shopping_box_header">
              <h3>Monthly Expense</h3>
          </div>
          <h2 style={{ color: "blue" }}>{MonthlyItem.length} Item </h2>

          <div style={{ width: 120, margin: "auto" }}>
            <CircularProgressbar
              value={percentage}
              text={`${Math.round(percentage)}%`}
              styles={buildStyles({
                textColor: "#333",
                pathColor: "#1976d2",  
                trailColor: "#e0e0e0",
                textSize: "16px"
              })}
            />
          </div>

          <p>{MonthlyExpenses} Rs Spent | {monthlyBudget - MonthlyExpenses} Rs Remaining | {monthlyBudget} Rs : Budget</p>
        </div>

        <div className="expense_box">
          <h3>Add Expense</h3>
          <input type="text" placeholder="Expense Title" name='title' className="expense_input_field" onChange={handleChange} />
         <select name="category" className="expense_input_field" value={expense.category} onChange={handleChange}>
                   <option value="">-- Select Category --</option>
                    {
                      budgets.map((budget)=>(
                          <option value={budget.category}>
                            {budget.category}
                            </option>
                      ))
                    }
         </select>

          <input type="number" placeholder="Expense Amount" name='amount' className="expense_input_field" onChange={handleChange}/>
          <Button variant="contained" color="secondary" fullWidth onClick={AddNewExpense}>
            Add New Expense
          </Button>
        </div>
      </div>

      <div id="expense_latest_expenses">
        <h2>Latest Expenses</h2>
          <section className="vae-list-expense" >
        {
          displayExpenses.map((element)=>(
            <article className="vae-card" key={element._id}>
              <div className="vae-card-left">
                <h3 className="vae-title">{element.title}</h3>
                <div className="vae-meta">
                  <span className="vae-cat">{element.category}</span>
                  <span className="vae-date">{element.date.slice(0, 10)}</span>
                </div>
              </div>
              <div className="vae-card-right">
                <div className="vae-amount">PKR {element.amount}</div>
              </div>
            </article>
          ))
        }
        </section>
      </div>
    </div>
  );
}

export default Expense;
