"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { API_URL, api, getToken } from "@/lib/api";

type Lead = { id: string; username: string; firstComment: string; sourceMediaId?: string; createdAt: string };

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () => leads.filter((lead) => lead.username.toLowerCase().includes(search.toLowerCase())),
    [leads, search]
  );

  useEffect(() => {
    api<Lead[]>("/leads").then(setLeads).catch(() => setLeads([]));
  }, []);

  async function exportCsv() {
    const token = getToken();
    const response = await fetch(`${API_URL}/leads/export`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "leads.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Leads</h1>
          <p className="mt-2 text-zinc-500">People captured from comment automation.</p>
        </div>
        <Button onClick={exportCsv}><Download size={16} /> Export CSV</Button>
      </div>
      <Card>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-zinc-400" size={16} />
          <Input className="pl-9" placeholder="Search usernames" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
      </Card>
      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-zinc-200/80 text-left text-zinc-500 dark:border-white/10">
              <th className="p-4">Username</th>
              <th className="p-4">First comment</th>
              <th className="p-4">Media</th>
              <th className="p-4">Created</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead) => (
              <tr key={lead.id} className="border-b border-zinc-100 dark:border-white/5">
                <td className="p-4 font-medium">@{lead.username}</td>
                <td className="p-4 text-zinc-500">{lead.firstComment}</td>
                <td className="p-4 text-zinc-500">{lead.sourceMediaId ?? "-"}</td>
                <td className="p-4 text-zinc-500">{new Date(lead.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
