import axios from "axios"
import { useEffect,useState } from "react"
import { useNavigate } from "react-router-dom"

export default function SendMoney(){

const [users,setUsers]=useState([])
const [receiver,setReceiver]=useState("")
const [amount,setAmount]=useState("")
const nav=useNavigate()

const token=localStorage.getItem("token")

useEffect(()=>{

axios.get("http://localhost:5000/api/account/users",
{headers:{Authorization:`Bearer ${token}`}})
.then(res=>setUsers(res.data))

},[])

const send=async()=>{

try{

await axios.post("http://localhost:5000/api/account/transfer",
{receiver_id:receiver,amount},
{headers:{Authorization:`Bearer ${token}`}})

alert("Money sent successfully ✅")

setReceiver("")
setAmount("")

}catch(err){
alert("Transfer failed")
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
width:"350px",
textAlign:"center"
}}>

<h2 style={{marginBottom:"20px"}}>Send Money</h2>

<select
value={receiver}
onChange={(e)=>setReceiver(e.target.value)}
style={{
width:"100%",
padding:"10px",
marginBottom:"15px",
border:"1px solid #ccc",
borderRadius:"5px"
}}
>

<option value="">Select User</option>

{users.map(u=>(

<option key={u.id} value={u.id}>{u.name}</option>

))}

</select>

<input
placeholder="Enter Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
style={{
width:"100%",
padding:"10px",
marginBottom:"15px",
border:"1px solid #ccc",
borderRadius:"5px"
}}
/>

<button
onClick={send}
style={{
width:"100%",
padding:"10px",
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
onClick={()=>nav("/dashboard")}
style={{
width:"100%",
padding:"10px",
marginTop:"15px",
background:"#6a11cb",
border:"none",
color:"white",
fontSize:"16px",
borderRadius:"5px",
cursor:"pointer"
}}
>
Back to Dashboard
</button>

</div>

</div>

)

}