"use client";

import { useEffect, useRef, useState } from "react";
import "./chat.css"


type Message = {

    id: number;

    role: "user" | "assistant";

    content: string;

}


// replace after API keys are received

async function getReply(history: Message[]): Promise<string> {

    await new Promise((resolve) => setTimeout(resolve, 800)); // add a delay

    const last = history[history.length - 1].content;

    return `(Placeholder!!!!) The tutor will answer here. "${last}"`;

}


export default function Chat_Page() {

    const [messages, setMessages] = useState<Message[]>([]);

    const [input, setInput] = useState("");

    const [loading, setloading] = useState(false);

    const [error, setError] = useState("");

    const bottomRef = useRef<HTMLDivElement>(null);


    useEffect(() => {

        bottomRef.current?.scrollIntoView({ behavior: "smooth"});

    }, [messages, loading]);


    async function handleSubmit(e: React.FormEvent) {

        e.preventDefault();

        const text = input.trim();

        if (!text || loading) return;


        const userMessage: Message = {id: Date.now(), role: "user", content: text};

        const updated = [...messages, userMessage];

        setMessages(updated);

        setInput("");

        setError("");

        setloading(true);


        try {

            const reply = await getReply(updated);

            setMessages([...updated, {id: Date.now() + 1, role: "assistant", content: reply}]);

        } catch {

            setError("Something went wrong. Please try again.")

        } finally {

            setloading(false);

        }

    }


    function newConversation() {

        setMessages([]);

        setError("");

        setInput("");

    }


    return (

        <main>
            
            <div>This is an AI tutor and some responses can be incorrect. Please refer answers against your lecture notes</div>

            <div>

                {messages.length === 0 && (

                    <p>Ask a question</p>

                )}

                {messages.map((m) => (

                    <div key={m.id}>

                        <div>{m.content}</div>

                    </div>

                ))}

                {loading && <p>Typing...</p>}
                {error && <p>{error}</p>}

                <div ref={bottomRef} />

            </div>

            <form onSubmit={handleSubmit}>

                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    autoFocus
                />

                <button 
                    type="submit"
                    disabled={loading || !input.trim()}
                >

                    Send

                </button>

                <button 
                    type="submit"
                    onClick={newConversation}
                >

                    New chat

                </button>

            </form>

        </main>

    )

}