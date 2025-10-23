import React, { useState } from "react";

export const Signin = () => {
    const [form, setForm] = useState({ email: "", password: "" });

    const submit = (e) => {
        e.preventDefault();
        console.log("User Info:", form);
    };

    return (
        <div>
            <form onSubmit={submit}>
                <h2>Sign In</h2>

                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <div></div>

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button type="submit">Sign In</button>
            </form>
        </div>
    );
};