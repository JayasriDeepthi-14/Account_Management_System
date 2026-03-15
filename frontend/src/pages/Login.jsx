import axios from "axios"
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

export default function Login(){

const [email,setEmail]=useState("")
const [password,setPassword]=useState("")

const nav=useNavigate()

const login=async()=>{

try{

const res=await axios.post("http://localhost:5000/api/auth/login",
{email,password})

localStorage.setItem("token",res.data.token)

nav("/dashboard")

}catch(err){
alert("Invalid credentials")
}

}

return(

<div style={{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(135deg,#6a11cb,#2575fc)"
}}>

<div style={{
background:"white",
padding:"40px",
borderRadius:"10px",
boxShadow:"0 10px 25px rgba(0,0,0,0.2)",
width:"320px",
textAlign:"center"
}}>

<h2 style={{marginBottom:"20px"}}>Login</h2>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
style={{
width:"100%",
padding:"10px",
margin:"10px 0",
border:"1px solid #ccc",
borderRadius:"5px"
}}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
style={{
width:"100%",
padding:"10px",
margin:"10px 0",
border:"1px solid #ccc",
borderRadius:"5px"
}}
/>

<button
onClick={login}
style={{
width:"100%",
padding:"10px",
background:"#2575fc",
border:"none",
color:"white",
fontSize:"16px",
borderRadius:"5px",
cursor:"pointer",
marginTop:"10px"
}}
>
Login
</button>

<p style={{marginTop:"15px"}}>
Don't have an account?{" "}
<Link to="/signup" style={{color:"#2575fc",fontWeight:"bold"}}>
Signup
</Link>
</p>

</div>

</div>

)

}