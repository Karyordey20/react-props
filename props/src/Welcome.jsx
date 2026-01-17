// default props
export const Welcome = ({name ="Guest", message ="please signup"})=>{
    return(
        <>
            <h3>Welcome {name}</h3>
            <p>{message}</p>
            
        </>
    )
}