import React, {useState} from "react";

let Counter3 = (props) => {
    const [count, setCount] = useState(0);


    const increase = () => setCount(count+1);
    const decrease = () => setCount(count-1);

    return(
        <div>
            <div><h2>My Counter 3</h2></div>
            <div><button onClick={increase}>+</button>{count}<button onClick={decrease}>-</button></div>
        </div>
    )
}

export default Counter3