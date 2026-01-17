import { Button } from "./Button"
  
export const React = ()=>{

      const handleReact = ()=>{
        return(
            alert("clicked a react button")
        )
    }
   return  (
    <>
        <Button text="React" onClick={handleReact}/>
    </>
        
   )
   
}