import { useState } from "react"
import { toast, ToastContainer } from "react-toastify"

export function Counter() {
    
    const [count, setCount] = useState(0)

    const increment = () => {
        setCount (prev => prev + 1)
    } 

    const decrement = () => {
        if(count <= 0 ) {
            toast.error('Count cannot be less than 0')
            return
        }
        setCount (prev => prev - 1)
    } 
    
    const reset = () => {
        setCount (0)
    }
    
    return(
        <div className="text-center p-3">
            <h2 className="text-2xl p-2">Counter</h2>
            <p>Count : {count}</p>
            <div className="flex p-2 justify-center gap-4"> 
                <button onClick={increment} className="px-5 py-2 border  font-medium rounded-xl ">
                Add
            </button>
            <button onClick={decrement} className="px-5 py-2 border  font-medium rounded-xl ">
                Remove
            </button>
            <button onClick={reset} className="px-5 py-2 border  font-medium rounded-xl ">
                Reset
            </button>
            </div>
            <ToastContainer />
        </div>
    )
}