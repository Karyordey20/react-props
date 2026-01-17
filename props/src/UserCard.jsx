import { User } from "./User"
// export const UserCard = ({name ,age ,stack ,experience})=>{
//     return(
//         <>
//             <User name={name} age={age} stack={stack} experience={experience}/>
//         </>
//     )
// }


// forwarding props with spread operator
// when adding other details which is not in the spread data, we sue the rest operator and spread operator to collect the data
export const UserCard = ({id,...props})=>{
    return(
        <>
            <h1>{id}</h1>
            <User {...props}/>
        </>
    )
}

// when sending only the data from preivous data, we can colletct the datas usin the spread operator
// export const UserCard = (props)=>{
//     return(
//         <>
//             <h1>user details</h1>
//             <User {...props}/>
//         </>
//     )
// }