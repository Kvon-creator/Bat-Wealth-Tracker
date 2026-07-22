"use client";

import {
    useState,
    type FormEvent
} from "react";

import { useRouter } from "next/navigation";

type LoginResponse = {
    message?: string;
};

export default function LoginPage() {
    const router = useRouter();

    const [password, setPassword] =
        useState("");

    const [message, setMessage] =
        useState("");

    const [
        isSubmitting,
        setIsSubmitting
    ] = useState(false);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setMessage("");
        setIsSubmitting(true);

        try {
            const response = await fetch(
                "/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json"
                    },
                    body: JSON.stringify({
                        password
                    })
                }
            );

            const data =
                (await response.json()) as
                    LoginResponse;

            if (!response.ok) {
                setMessage(
                    data.message ||
                        "Login failed"
                );

                return;
            }

            router.push("/");
            router.refresh();
        } catch {
            setMessage(
                "Unable to connect to the server"
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="login-main">
            <section className="login-section">
                <h1>Batcave Authorization</h1>

                <p>
                    Enter the Wayne Enterprises
                    administrator password.
                </p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="password">
                        Administrator Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(event) => {
                            setPassword(
                                event.target.value
                            );
                        }}
                        required
                        autoComplete="current-password"
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? "Authorizing..."
                            : "Enter System"}
                    </button>

                    {message && (
                        <p
                            className="page-error"
                            role="alert"
                        >
                            {message}
                        </p>
                    )}
                </form>
            </section>
        </main>
    );
}