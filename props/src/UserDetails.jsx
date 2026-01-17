import { Admin } from "./admin"
import { Student } from "./student"

export const UserDetails = ({name, role,isOnline})=>{
//     if(isOnline){
//     return(
//         <div>
//             <h2>{name}</h2>
//             <p>{role}</p>
//             <p>Available for chatting</p>
//             <button>Online</button>
//         </div>
//     )
// }
// return(
//     <div>
//         <h2>{name}</h2>
//         <p>{role}</p>
//         <p>Offline</p>
//         <button>Send a message</button>
//     </div>
// )
if(role === "admin"){
       return(
        <div>
            <h2> {name = "Adegbaju Jacob"}</h2>
            <p>{isOnline ? "Online":"Offline"}</p>
            <Admin name={name}/>
        </div>
    )
}

    return(
        <div>
            <h2>{name = "Oguntolu Adedigba"}</h2>
            <p>{isOnline ? "Online":"Offline"}</p>
            <Student name={name}/>
        </div>
    )
 
}