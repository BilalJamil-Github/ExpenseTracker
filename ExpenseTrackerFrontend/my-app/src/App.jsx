import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LandingPage from './Component/LandingPage/Landingpage';
import Dashboard from './Component/Dashboard/Dashboard';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Authentication from './Component/Authentication/Authentication'
import DashboardHome from './Component/Dashboard/DashboardHome';
import Budget from './Component/Budget/Budget';
import Expense from './Component/Expense/Expense';
import ViewAllExpense from './Component/Expense/ViewAllExpense';
import { SnackbarProvider } from "notistack";

function App() {
   const router = createBrowserRouter([ 
      {
           path:"/",
           element:<LandingPage/>
       },
       {
          path:"/auth",
          element:<Authentication/>
       },
      {
            path:"/dashboard",
           element:<Dashboard/>,
           
           children:[
             {
               index: true, 
                element: <DashboardHome />,
            },
            {
                path: "budget",    
                element: <Budget />
            },
            {
                path: "expenses",     
                element: <Expense />,
               
           },
           {
               path:"expenses/expenseView",
               element: <ViewAllExpense/>
           }
            
            ]
      }
   ])


  return (
    <>
       <SnackbarProvider maxSnack={3} autoHideDuration={3000}>
           <RouterProvider router={router} />
        </SnackbarProvider>
    </>
  )
}

export default App
