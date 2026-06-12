import { useState } from "react";

export default function FirstPage() {
    const [count, setCount] = useState(0);

    return(
        <div>
            <h1>カウント: {count}</h1>

            <button onClick={() => setCount(count + 1)}>
                +1
            </button>

            <button onClick={() => setCount(count - 1)}>
                -1
            </button>

            <button onClick={() => setCount(0)}>
                リセット
            </button>
        </div>
    );
}