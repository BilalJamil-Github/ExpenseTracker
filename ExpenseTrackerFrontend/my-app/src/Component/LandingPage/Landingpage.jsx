import { Link } from "react-router-dom";
import "./LandingPage.css";
import { useEffect, useState } from "react";

function LandingPage() {

  const [isLogin , setIsLogin] = useState(false);
  const [token , settoken] = useState("");
  const [userid , setuserid] = useState("");

   useEffect(()=>{
        let token = localStorage.getItem('token');
        let id = localStorage.getItem('userid');
        settoken(token);
        setuserid(id);
        if(token && id != "" || token && id != null){
             setIsLogin(true);
        }
   })

  const logout = ()=>{
    localStorage.clear();
    setIsLogin(false);
  }
    

  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1 className="logo">ExpenseTracker</h1>
        <nav>

          {
            isLogin ?  <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/" onClick={()=>{logout()}}>Logout</Link></li>
          </ul> :  <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/auth">Sign In</Link></li>
          </ul>   
          }
         
           <li id="line_link">
                <div className="line"></div>
                <div className="line"></div>
                <div className="line"></div>
            </li>
        </nav>
      </header>

      <main className="landing-main">
        <div className="landing-text">
          <h2>Track Your Expenses, Simplify Your Life</h2>
          <p>
            Stay on top of your finances with an easy-to-use dashboard, quick 
            expense adding, and smart updates.
          </p>
          <Link to={isLogin ? "/dashboard" : "/auth"}>
              {isLogin ? <> </> :  <button className="cta-button">Get Started</button>}
          </Link>

        </div>
        <div className="landing-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/9553/9553184.png"
            alt="Expense illustration"
          />
        </div>
      </main>
      <>
      

  <section className="services">
    <h2 id="service_heading">ExpenseTracker is loaded with free features</h2>

    <div id="service_holder">
           <div className="service">
              <img className="service_images" src="https://cdn-icons-png.flaticon.com/512/5648/5648150.png" alt="" srcset="" />
              <h3>Effortless Expense Management</h3>
              <p>Easily add, update, or remove expenses anytime to stay on top of your finances.</p>
           </div>
           <div className="service">
               <img className="service_images" src="https://uxwing.com/wp-content/themes/uxwing/download/crime-security-military-law/safety-icon.png" alt="" srcset="" />
               <h3>Secure & Private</h3>
               <p>All your financial information is safe, private, and only accessible to you.</p>
           </div>
           <div className="service">
               <img className="service_images" src="https://cdn-icons-png.freepik.com/512/9422/9422274.png" alt="" srcset="" />
               <h3>Smart Insights & Reports</h3>
               <p>Visualize your spending habits with clear charts and summaries to make informed decisions.</p>
           </div>
    </div>
    
  </section>




      </>
      <footer className="landing-footer">
        <p>© 2025 ExpenseTracker by Bilal Jamil | All rights reserved.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
