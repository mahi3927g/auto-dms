"use client";

import { Instagram } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

export default function SettingsPage() {
  async function connectInstagram() {
    try {
      const data = await api<{ url: string }>("/meta/connect");

      window.location.href = data.url;
    } catch (error) {
      console.error(error);
      alert("Failed to connect Instagram");
    }
  }

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-4xl font-bold text-white">
          Settings
        </h1>

        <p className="mt-2 text-zinc-400">
          Connect your Instagram Professional account.
        </p>
      </div>

      <Card className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-pink-500/10 p-4 text-pink-400">
            <Instagram size={28} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Instagram Professional Account
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Connect Instagram using Meta OAuth.
            </p>
          </div>
        </div>

        <Button
          onClick={connectInstagram}
          className="
            rounded-xl
            bg-gradient-to-r
            from-fuchsia-500
            to-cyan-500
            px-6
            text-white
          "
        >
          Connect
        </Button>
      </Card>
    </div>
  );
}