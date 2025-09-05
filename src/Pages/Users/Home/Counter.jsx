import { useEffect } from "react"

function Counter (){
    useEffect(()=>{
        data =fetch('https://jsonplaceholder.typicode.com/users/1"')
        console.log(data)
    },[])


    return <h1>COunter</h1>
}
export default Counter