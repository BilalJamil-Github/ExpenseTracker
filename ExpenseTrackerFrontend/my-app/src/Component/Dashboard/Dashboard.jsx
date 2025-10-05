import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import './Dashboard.css'

function Dashboard() {
  return (
    <div id="main_div">
        <div id="side_bar">
            <Sidebar />
        </div>
      <div id="centre_div">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;
