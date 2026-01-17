// destructuring props
export const User = ({name ,age ,stack ,experience}) =>{
  return(
    <div>
        <h1>{name}</h1>
        <h4>I am {age} years old</h4>
        <h4>MY stack are in {stack}</h4>
        <h4>I have {experience} experience</h4>
    </div>
  )
}
