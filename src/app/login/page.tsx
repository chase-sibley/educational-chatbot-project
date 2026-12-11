"use client";

import { useState } from "react";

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

        <main className="flex min-h-screen items-center justify-center">

            <form onSubmit={handleSubmit} className="flex w-80 flex-col gap-3">

                <h1 className="text-x1 font-semibold">Enter password</h1>

                <input

                    type="password"

                    value={password}

                    onChange={(e) => setPassword(e.target.value)}

                    className="rounded border px-3 py-2"

                    placeholder="Password"

                    autoFocus

                />

                <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">Enter</button>

                {error && <p className="text-sm text-red-600">{error}</p>}

            </form>

        </main>

    );

}