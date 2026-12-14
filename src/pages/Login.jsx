import { useState } from "react";
import {users} from "../data/users";
import Button from "../components/ui/Button";
import {useNavigate} from "@tanstack/react-router";
import { EyeOff,Eye } from "lucide-react";
import { useUser } from "../hooks/useUser";

function Login(){
 
  const [formData,setformData]=useState({
    email:"",
    password:""
  })

  const {user,login,logout}=useUser()

  const [showpassword,setshowpassword]=useState(false);
  
  const navigate=useNavigate()

  const [error,seterror]=useState("")

  function handleChange(e){
    const {name,value}= e.target;
    setformData((previous)=>({
      ...previous,[name]: value
    }))
  }

  function handlesubmit(e){
    e.preventDefault();
    if(!formData.email.trim() || !formData.password ){
      seterror("please fill in all the fields");
      return
    }

    const user = users.find(
      (item)=> item.email === formData.email.trim().toLowerCase() && item.password === formData.password
    );
    if(!user){
      seterror("Invalid email or Password")
      return
    }
    seterror("");
    login(user)
   navigate({
    to: "/dashboard"
   })
  }
  return(
    <>
    <main className="login-page">
      <section className="login-card">
        <div className="login-header">
          <span className="login-logo">SF</span>
          <h1 className="login-credentials">Welcome to SkillForge</h1>
          <p className="login-subtitle">Login to continue your learning journey</p>
        </div>

        {user ? (
          <div className="logged-in-box">
            <p className="logged-in-text">You are logged in as <strong>{user.name}</strong></p>
            <Button onClick={logout}>Logout</Button>
          </div>
        ) : (
        <form className="login-form" action="" onSubmit={handlesubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
       <input type="email" name="email" id="email" className="form-input" value={formData.email} onChange={handleChange} />
          </div>

          <div className="form-group">
            <div className="label-row">
              <label className="form-label" htmlFor="password">Password</label>
              <a className="forgot-link" href="#">Forgot password?</a>
            </div>
            <div className="password-wrapper">
              <input className="form-input" name="password" id="password" placeholder="Enter your password" type={showpassword ? "text" : "password"} value={formData.password} onChange={handleChange}
               />
              <button type="button" className="password-toggle" onClick={()=> setshowpassword(!showpassword)}>
                {showpassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <label className="remember-me">
            <input className="remember-checkbox" type="checkbox" />
            Remember me
          </label>

          {error && <p className="login-error">{error}</p>}

          <Button type="submit">Login</Button>

          <p className="login-divider"><span>or</span></p>

          <p className="signup-text">
            Don't have an account? <a className="signup-link" href="#">Sign up</a>
          </p>
        </form>
        )}
      </section>

      <aside className="login-side">
        <h2 className="login-side-heading">Learn. Build. Grow.</h2>
        <p className="login-side-text">
          Join thousands of learners building real skills with SkillForge.
        </p>
        <ul className="login-side-list">
          <li className="login-side-item">20+ expert-led courses</li>
          <li className="login-side-item">Structured learning roadmaps</li>
          <li className="login-side-item">Track your progress</li>
          <li className="login-side-item">Learn at your own pace</li>
        </ul>
      </aside>
    </main>
    </>
  )
}

export default Login;
