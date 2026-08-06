import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

const Register = () => {

  const navigate = useNavigate();

  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");

  const submitHandler = async(e)=>{

    e.preventDefault();

    const res = await fetch("/api/auth/register",{

      method:"POST",

      headers:{
        "Content-Type":"application/json",
      },

      body:JSON.stringify({

        username,
        password

      })

    });

    const data = await res.json();

    if(!res.ok){

      return alert(data.message);

    }

    alert("Registration Successful!");

    navigate("/login");

  };

  return (

    <div className="auth-page">

      <div className="auth-card">

        <h1>ShopNest</h1>

        <h2>Create Account</h2>

        <p>Join ShopNest and start shopping.</p>

        <form onSubmit={submitHandler}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">

            Register

          </button>

        </form>

        <div className="switch-auth">

          Already have an account?

          <Link to="/login">

            Login

          </Link>

        </div>

      </div>

    </div>

  );

};

export default Register;