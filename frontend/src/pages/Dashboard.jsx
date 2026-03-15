import axios from "axios"
import { useEffect,useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Dashboard(){

const [balance,setBalance]=useState(0)
const nav=useNavigate()

useEffect(()=>{

const token=localStorage.getItem("token")

axios.get("http://localhost:5000/api/account/balance",
{headers:{Authorization:`Bearer ${token}`}})
.then(res=>setBalance(res.data.balance))

},[])

const logout=()=>{
localStorage.removeItem("token")
nav("/")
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
width:"350px",
textAlign:"center"
}}>

<h1 style={{marginBottom:"20px"}}>Dashboard</h1>

<div style={{
background:"#f4f6ff",
padding:"20px",
borderRadius:"8px",
marginBottom:"20px"
}}>

<h3>Your Balance</h3>

<h2 style={{color:"#2575fc"}}>₹ {balance}</h2>

</div>

<button
onClick={()=>nav("/send")}
style={{
width:"100%",
padding:"10px",
margin:"10px 0",
background:"#2575fc",
border:"none",
color:"white",
fontSize:"16px",
borderRadius:"5px",
cursor:"pointer"
}}
>
Send Money
</button>

<button
onClick={()=>nav("/statement")}
style={{
width:"100%",
padding:"10px",
margin:"10px 0",
background:"#6a11cb",
border:"none",
color:"white",
fontSize:"16px",
borderRadius:"5px",
cursor:"pointer"
}}
>
View Transactions
</button>

<button
onClick={logout}
style={{
width:"100%",
padding:"10px",
marginTop:"15px",
background:"#ff4d4d",
border:"none",
color:"white",
fontSize:"16px",
borderRadius:"5px",
cursor:"pointer"
}}
>
Logout
</button>

</div>

</div>

)

}