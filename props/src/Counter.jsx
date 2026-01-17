export const Counter = () =>{
    let count = 0
    const handleCount = () =>{
        count +=1
        console.log(count)
    }

    return (
        <>
            <h1>Count:{count}</h1>
            <button onClick={handleCount}>Add</button>
        </>
    )
}