"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { api, setToken } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await api<{ token: string }>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name: form.get("name"), email: form.get("email"), password: form.get("password") })
      });
      setToken(response.token);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-6">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-semibold">Create workspace</h1>
        <form className="mt-6 grid gap-4" onSubmit={submit}>
          <Input name="name" placeholder="Your name" required />
          <Input name="email" type="email" placeholder="you@example.com" required />
          <Input name="password" type="password" placeholder="At least 10 characters" minLength={10} required />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button>Create account</Button>
        </form>
        <p className="mt-5 text-sm text-zinc-500">
          Already registered? <Link className="font-medium text-teal-600" href="/auth/login">Sign in</Link>
        </p>
      </Card>
    </main>
  );
}
