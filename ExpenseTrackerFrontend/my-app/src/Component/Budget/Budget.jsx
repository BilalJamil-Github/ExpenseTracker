import React, { useState , useEffect } from "react";
import "./Budget.css";
import NewBudget from "./NewBudget";
import axios from "axios";

function Budget() {

  const [budgets , setbudgets] = useState([])
  const [userId , setuserId] = useState("");
  const [token , setToken] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [reload, setreload] = useState(false);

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
  }, [token , reload])


  const createNewBudget = () => {
    setOpenCreate(!openCreate);
  };

  return (
    <div className="budget-wrapper">
      <div className={`budget-container ${openCreate ? "blurred" : ""}`}>
        <h2>My Budgets</h2>
        <div className="budget-cards">
          {budgets.map((b, i) => {
            const remaining = b.limitAmount - b.spentAmount;
            const percent = Math.min((b.spentAmount / b.limitAmount) * 100, 100);

            return (
              <div key={i} className="budget-card">
                <div className="budget-header">
                  <h3>{b.category}</h3>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <div className="budget-details">
                  <span className="spent">Spent: {b.spentAmount} Rs</span>
                  <span className="remaining">Remaining: {remaining} Rs</span>
                  <span className="month">Month: {b.month}</span>
                </div>
              </div>
            );
          })}

          <div
            className="budget-card-add budget-card"
            onClick={() => {
              createNewBudget();
            }}
          >
            <span id="plus">+</span>
            <p>Create New Budget</p>
          </div>
        </div>
      </div>

      {openCreate && (
        <div className="overlay">
          <NewBudget setOpenCreate={setOpenCreate} setreload={setreload} reload={reload}/>
        </div>
      )}
    </div>
  );
}

export default Budget;
