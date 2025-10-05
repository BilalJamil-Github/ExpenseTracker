import React, { useEffect, useMemo, useState } from "react";
import "./ViewAllExpense.css";
import axios from "axios";
import { useSnackbar } from 'notistack';

const ViewAllExpense = () => {

  const { enqueueSnackbar } = useSnackbar();
    const [userId , setuserId] = useState("");
    const [token , setToken] = useState("");
    const [expenseData , setExpenseData] = useState([]);
    const [refresh , setrefresh] = useState(false);
    const [search , setSearch] = useState(""); 
    const [filterData , setfilterData] = useState([]);
    const [categories , setcategories] = useState([]);
    const [datefilter , setdatefilter] = useState(['All' ,'Oldest' , 'Newest' , 'Highest amount' , 'Lowest amount'])
    const [months , setmonths] = useState([]);

   useEffect(()=>{
        let userid = localStorage.getItem('userid');
        let token = localStorage.getItem('token');
        setuserId(userid);
        setToken(token)
   }, [])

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
        setExpenseData(res.data);
        setfilterData(res.data)
        console.log(res.data)

        const uniqueCategories = [...new Set(res.data.map(exp => exp.category))];
        setcategories(uniqueCategories);

      }
    })
    .catch((err) => {
      console.error(err);
      enqueueSnackbar("Failed to fetch expenses", { variant: "error" });
    });
  }
}, [userId, token , refresh]);

 const Total = useMemo(()=>{
  console.log("expense Data = ",expenseData);
      return expenseData.reduce((sum , expense)=> sum + expense.amount , 0)
  } , [expenseData])

  const deleteExpense = (id)=>{
       axios.delete(`http://localhost:8080/api/expense/deleteExpense/${id}` , {
           headers : {
             Authorization : `Bearer ${token}`,
             "Content-Type": "application/json"
           }
       }).then((res)=>{
          if(res.data){
              setrefresh(!refresh)
          }
       }).catch((err)=>{
         console.log(err)
       })
  }
  
  const filter = (e)=>{
       setSearch(e.target.value)
       console.log(search)
       if(e.target.value.trim() === ""){
         setfilterData(expenseData); 
         console.log("filter data = ",filterData)
         
       }else{
          const newexpenseData = expenseData.filter((expense)=>{
             return expense.title.includes(e.target.value) || expense.category.includes(e.target.value)
          })
         setfilterData(newexpenseData)
         console.log("Filter Data = " , filterData)
       }
  }

const handleCategoryFilter = (category) => {
  if (category === "" || category === "All") {
    setfilterData(expenseData);
  } else {
    const newexpenseData = expenseData.filter(
      (expense) => expense.category === category
    );
    setfilterData(newexpenseData);
  }
};

useEffect(()=>{
   fetchingAllMonths();
} , [expenseData])


const fetchingAllMonths = ()=>{
     let months = expenseData.map(expense => new Date(expense.date).toLocaleString("default", { month: "short" }));
     setmonths(months)
}


const handleDateFilter = (date)=>{
    if(date === "" || date === "All"){
      setfilterData(expenseData);
    }else {

       let sortedData = [...expenseData];
   if(date == "Newest"){
       sortedData.sort((a, b) => new Date(b.date) - new Date(a.date));
   }else if(date == "Oldest"){
       sortedData.sort((a, b) => new Date(a.date) - new Date(b.date))
   }else if(date == "Highest amount"){
       sortedData.sort((a, b) => b.amount - a.amount)
   }else if(date == "Lowest amount"){
        sortedData.sort((a, b) => a.amount - b.amount)
   }
   setfilterData(sortedData)
  }
}

const handleMonthFilter = (month)=>{
    if(month === "" || month === "All"){
      setfilterData(expenseData);
    }else {
        let filteredData = expenseData.filter((expense)=>{
            const expenseMonth = new Date(expense.date).toLocaleString("default", { month: "short" });
            return expenseMonth == month;
        })
        setfilterData(filteredData)
  }
}




 

  return (
    <div className="vae-container">
      <header className="vae-header">
        <h1>View All Expenses</h1>
        <p className="vae-sub">Quick overview of your recent spending</p>
      </header>

      <section className="vae-controls">
        <div className="vae-search">
          <input type="text" placeholder="Search by title or category..." value={search} onChange={(e)=>{filter(e)}}/>
        </div>

        <div className="vae-filters">
          <select onChange={(e) => handleCategoryFilter(e.target.value)}>
             <option value="">All</option>
            {
              categories.map((value , index)=>(
                 <option key={index} value={value}>{value}</option>
              ))
            }
          </select>

          <select onChange={(e) => handleDateFilter(e.target.value)}>
              {
                 datefilter.map((value , index)=> (
                     <option key={index} value={value}>{value}</option>
                 ))
              }
          </select>


          <select onChange={(e) => handleMonthFilter(e.target.value)}>
            <option value="">All</option>
              {
                 months.map((value , index)=> (
                     <option key={index} value={value}>{value}</option>
                 ))
              }
          </select>
        </div>
      </section>

      <section className="vae-summary">
        <div className="vae-total">
          <span>Total</span>
          <strong>PKR {Total}</strong>
        </div>
        <div className="vae-count">Showing {filterData.length} expenses</div>
      </section>

      <section className="vae-list">
       
       {
           Array.from(filterData).map((element)=>(
            <article className="vae-card">
          <div className="vae-card-left">
            <h3 className="vae-title">{element.title}</h3>
            <div className="vae-meta">
              <span className="vae-cat">{element.category}</span>
              <span className="vae-date">
                {new Date(element.date).toLocaleDateString("en-PK", {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
             })}
          </span>
            </div>
          </div>
          <div className="vae-card-right">
            <div className="vae-amount">PKR {element.amount}</div>
            <div className="vae-trash" onClick={()=>{deleteExpense(element.id)}}>🗑</div>
          </div>
          
        </article>
           ))
    
       }
      </section>

      <footer className="vae-footer">
        <small>Tip: Use the search box above to filter expenses easily.</small>
      </footer>
    </div>
  );
};

export default ViewAllExpense;
