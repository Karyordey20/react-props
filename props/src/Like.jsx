import { Button } from "./Button"
  
export const Like = ()=>{

      const handleLike = ()=>{
        return(
            alert("clicked a like button")
        )
    }
   return  (
    <>
        <Button text="like" onClick={handleLike}/>
    </>
        
   )
   
}