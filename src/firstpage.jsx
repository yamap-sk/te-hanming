import { useState } from "react";

export default function FirstPage() {

    const [message, setMessage] = useState("");

    async function sendMessage() {

        console.log("送信ボタンが押された");

        try{

            const response = await fetch(
                "http://localhost:3001/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                        "application/x-www-form-urlencoded"
                    },
                    body: `message=${message}`
                }
            );

            console.log("送信完了！");

            const text = await response.text();

            console.log(text);
        }catch(error) {
            
            console.log("エラー発生");

            console.error(error);
        }
    }

    return (
        <div>
            <h1>Reactチャット</h1>

            <input
                value={message}
                onChange={(e) =>
                    setMessage(e.target.value)
                }
            />

            <button onClick={sendMessage}>
                送信
            </button>

            <p>{message}</p>
        </div>
    );
}