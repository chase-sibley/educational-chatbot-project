"use client";

import { useState } from "react";
import "./login.css";

export default function LoginPage() {

    const [password, setPassword] = useState("");

    const [error, setError] = useState("")


    async function handleSubmit(e: React.FormEvent) {

        e.preventDefault();

        setError("");

        const res = await fetch("/api/login", {

            method: "POST",

            headers: { "Content-Type": "application/json" },

            body: JSON.stringify({ password }),

        });

        if (res.ok) {

            window.location.href = "/";

        } else {

            setError("Incorrect password.");

        }

    }


    return (

        <main className="login-main">

            <form onSubmit={handleSubmit} className="login-form">

                <h1 className="login-h1">Enter password</h1>

                <input

                    type="password"

                    value={password}

                    onChange={(e) => setPassword(e.target.value)}

                    className="login-input"

                    placeholder="Password"

                    autoFocus

                />

                <button type="submit" className="login-button">Enter</button>

                {error && <p className="login-error">{error}</p>}

            </form>

        </main>

    );

}