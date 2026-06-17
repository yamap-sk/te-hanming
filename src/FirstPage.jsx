import { useState } from "react";
import "./FirstPage.css";

export default function FirstPage() {
    const [count, setCount] = useState(0);

    return(
        <div className="button-group">
            <h1 className="title">
                カウント: {count}
            </h1>

            <button 
                className="btn plus"
                onClick={() => setCount(count + 1)}
            >
                +1
            </button>

            <button 
                className="btn minus"
                onClick={() => setCount(count - 1)}
            >
                -1
            </button>

            <button
                className="btn reset"
                onClick={() => setCount(0)}
            >
                リセット
            </button>
        </div>
    );
}