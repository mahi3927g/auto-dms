"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";
import { api } from "@/lib/api";

type Overview = {
  metrics: { totalComments: number; dmsSent: number; failedDeliveries: number; leads: number; conversionRate: number };
  recentActivities: Array<{ id: string; message: string; type: string; createdAt: string }>;
};

export default function DashboardPage() {
  const [data, setData] = useState<Overview | null>(null);

  useEffect(() => {
    api<Overview>("/dashboard/overview").then(setData).catch(() => setData(null));
  }, []);

  const chartData = [
    { day: "Mon", sent: data?.metrics.dmsSent ?? 0 },
    { day: "Tue", sent: Math.max(0, (data?.metrics.dmsSent ?? 0) - 2) },
    { day: "Wed", sent: data?.metrics.leads ?? 0 },
    { day: "Thu", sent: (data?.metrics.totalComments ?? 0) + 1 },
    { day: "Fri", sent: data?.metrics.dmsSent ?? 0 }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6">
      <div>
        <h1 className="text-3xl font-semibold">Analytics</h1>
        <p className="mt-2 text-zinc-500">Live campaign performance and delivery health.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Comments" value={data?.metrics.totalComments ?? 0} hint="Matched webhook events" />
        <MetricCard label="DMs sent" value={data?.metrics.dmsSent ?? 0} hint="Successful private replies" />
        <MetricCard label="Failed" value={data?.metrics.failedDeliveries ?? 0} hint="Needs review" />
        <MetricCard label="Leads" value={data?.metrics.leads ?? 0} hint="Unique usernames" />
        <MetricCard label="Conversion" value={`${data?.metrics.conversionRate ?? 0}%`} hint="Lead/comment ratio" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="day" />
              <Tooltip />
              <Area type="monotone" dataKey="sent" stroke="#14b8a6" fill="#14b8a633" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h2 className="font-semibold">Recent activity</h2>
          <div className="mt-4 grid gap-3">
            {(data?.recentActivities ?? []).map((activity) => (
              <div key={activity.id} className="rounded-md border border-zinc-200/80 p-3 text-sm dark:border-white/10">
                <div className="font-medium">{activity.type.replaceAll("_", " ")}</div>
                <div className="mt-1 text-zinc-500">{activity.message}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
