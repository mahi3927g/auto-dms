"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { api, setToken } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();

  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    const form = new FormData(event.currentTarget);

    try {
      const response = await api<{ token: string }>("/auth/login", {
        method: "POST",

        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password")
        })
      });

      setToken(response.token);

      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed"
      );
    }
  }

  return (
    <main
      className="
        relative
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden

        bg-[#050816]

        px-6
        py-10
      "
    >
      {/* Glow Effects */}
      <div className="absolute left-[-150px] top-[-150px] h-[350px] w-[350px] rounded-full bg-fuchsia-500/20 blur-3xl" />

      <div className="absolute bottom-[-150px] right-[-150px] h-[350px] w-[350px] rounded-full bg-cyan-500/20 blur-3xl" />

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:70px_70px]" />

      <Card
        className="
          relative
          z-10

          w-full
          max-w-md

          rounded-[32px]

          border
          border-white/10

          bg-[#0d1222]/90

          p-8

          backdrop-blur-2xl

          shadow-2xl
          shadow-black/40
        "
      >
        {/* Heading */}
        <div>
          <h1
            className="
              text-4xl
              font-black
              tracking-tight
              text-white
            "
          >
            Welcome back
          </h1>

          <p className="mt-3 text-sm leading-6 text-zinc-400">
            Sign in to continue managing your Instagram automation workflows.
          </p>
        </div>

        {/* Form */}
        <form
          className="mt-8 space-y-5"
          onSubmit={submit}
        >
          <Input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <Input
            name="password"
            type="password"
            placeholder="Password"
            required
          />

          {error && (
            <p className="text-sm text-red-500">
              {error}
            </p>
          )}

          <Button
            className="
              h-12
              w-full

              rounded-2xl

              bg-gradient-to-r
              from-fuchsia-500
              to-cyan-500

              text-base
              font-semibold
              text-white

              shadow-lg
              shadow-fuchsia-500/20

              hover:opacity-90
            "
          >
            Sign In
          </Button>
        </form>

        {/* Footer */}
        <p
          className="
            mt-8
            text-center
            text-sm
            text-zinc-400
          "
        >
          New here?{" "}

          <Link
            className="
              font-semibold
              text-cyan-400
              transition-colors
              hover:text-cyan-300
            "
            href="/auth/register"
          >
            Create an account
          </Link>
        </p>
      </Card>
    </main>
  );
}