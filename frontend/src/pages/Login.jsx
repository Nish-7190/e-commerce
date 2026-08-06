import React,{useState,useContext} from "react";
import {Link,useNavigate} from "react-router-dom";
import {AuthContext} from "../context/AuthContext";
import "../styles/auth.css";

const Login=()=>{

const navigate=useNavigate();

const {login}=useContext(AuthContext);

const [username,setUsername]=useState("");

const [password,setPassword]=useState("");

const submitHandler=async(e)=>{

e.preventDefault();

const res=await fetch("/api/auth/login",{

method:"POST",

headers:{

"Content-Type":"application/json",

},

body:JSON.stringify({

username,

password

})

});

const data=await res.json();

if(!res.ok){

return alert(data.message);

}

login(data);

navigate("/");

};

return(

<div className="auth-page">

<div className="auth-card">

<h1>ShopNest</h1>

<h2>Welcome Back</h2>

<p>Login to continue shopping.</p>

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

Login

</button>

</form>

<div className="switch-auth">

Don't have an account?

<Link to="/register">

Register

</Link>

</div>

</div>

</div>

);

};

export default Login;