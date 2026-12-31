import { useState } from "react";

const User = ({ name, city }) => {
    const [count,setCount] = useState(0);
    return (
        <div>
            <h1>Count: {count}</h1>
            <h1>{name}</h1>
            <h2>{city}</h2>
        </div>
    )
}

export default User;