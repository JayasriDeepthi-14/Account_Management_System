import axios from "axios"
import { useEffect,useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Statement(){

const [data,setData]=useState([])
const nav=useNavigate()

useEffect(()=>{

const token=localStorage.getItem("token")

axios.get("http://localhost:5000/api/account/statement",
{headers:{Authorization:`Bearer ${token}`}})
.then(res=>setData(res.data))

},[])

return(

<div style={{
minHeight:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(135deg,#6a11cb,#2575fc)",
padding:"20px"
}}>

<div style={{
background:"white",
padding:"30px",
borderRadius:"10px",
boxShadow:"0 10px 25px rgba(0,0,0,0.2)",
width:"600px",
textAlign:"center"
}}>

<h2 style={{marginBottom:"20px"}}>Transaction Statement</h2>

<table style={{
width:"100%",
borderCollapse:"collapse"
}}>

<thead>

<tr style={{
background:"#2575fc",
color:"white"
}}>

<th style={{padding:"10px"}}>Date</th>
<th style={{padding:"10px"}}>Type</th>
<th style={{padding:"10px"}}>Amount</th>

</tr>

</thead>

<tbody>

{data.map((t,index)=>(

<tr
key={index}
style={{
color:t.transaction_type==="credit"?"green":"red",
borderBottom:"1px solid #ddd"
}}
>

<td style={{padding:"10px"}}>
{new Date(t.created_at).toLocaleDateString()}
</td>

<td style={{padding:"10px"}}>
{t.transaction_type}
</td>

<td style={{padding:"10px"}}>
₹ {t.amount}
</td>

</tr>

))}

</tbody>

</table>

<button
onClick={()=>nav("/dashboard")}
style={{
marginTop:"20px",
padding:"10px",
width:"100%",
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