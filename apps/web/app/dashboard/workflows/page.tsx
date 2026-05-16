"use client";

import {
  Background,
  Controls,
  Edge,
  MiniMap,
  Node,
  ReactFlow
} from "reactflow";

import "reactflow/dist/style.css";

const nodes: Node[] = [
  {
    id: "1",
    position: { x: 80, y: 180 },
    data: {
      label: (
        <div className="w-[220px] rounded-3xl border border-fuchsia-500/20 bg-[#111827]/95 p-5 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 inline-flex rounded-full bg-fuchsia-500/15 px-3 py-1 text-xs font-semibold text-fuchsia-300">
            TRIGGER
          </div>

          <h3 className="text-lg font-bold text-white">
            Comment on Reel
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            User comments “link” or “course”
          </p>
        </div>
      )
    },
    draggable: true
  },

  {
    id: "2",
    position: { x: 420, y: 180 },
    data: {
      label: (
        <div className="w-[240px] rounded-3xl border border-cyan-500/20 bg-[#111827]/95 p-5 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 inline-flex rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">
            PUBLIC REPLY
          </div>

          <h3 className="text-lg font-bold text-white">
            Reply to Comment
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            “Check your DM 👀”
          </p>
        </div>
      )
    }
  },

  {
    id: "3",
    position: { x: 800, y: 180 },
    data: {
      label: (
        <div className="w-[260px] rounded-3xl border border-emerald-500/20 bg-[#111827]/95 p-5 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            DM MESSAGE
          </div>

          <h3 className="text-lg font-bold text-white">
            Send Instagram DM
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            “Hey {"{username}"}, here’s your course link 🚀”
          </p>
        </div>
      )
    }
  },

  {
    id: "4",
    position: { x: 1180, y: 120 },
    data: {
      label: (
        <div className="w-[240px] rounded-3xl border border-orange-500/20 bg-[#111827]/95 p-5 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 inline-flex rounded-full bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-300">
            CONDITION
          </div>

          <h3 className="text-lg font-bold text-white">
            Is Following?
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Check if user follows account
          </p>
        </div>
      )
    }
  },

  {
    id: "5",
    position: { x: 1540, y: 40 },
    data: {
      label: (
        <div className="w-[240px] rounded-3xl border border-purple-500/20 bg-[#111827]/95 p-5 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 inline-flex rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-300">
            SUCCESS
          </div>

          <h3 className="text-lg font-bold text-white">
            Deliver Product
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Send premium access link
          </p>
        </div>
      )
    }
  },

  {
    id: "6",
    position: { x: 1540, y: 300 },
    data: {
      label: (
        <div className="w-[240px] rounded-3xl border border-rose-500/20 bg-[#111827]/95 p-5 shadow-2xl backdrop-blur-xl">
          <div className="mb-3 inline-flex rounded-full bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
            FOLLOW ACTION
          </div>

          <h3 className="text-lg font-bold text-white">
            Ask to Follow
          </h3>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            “Follow us to unlock access 🔒”
          </p>
        </div>
      )
    }
  }
];

const edges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    style: { stroke: "#d946ef", strokeWidth: 2 }
  },

  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
    style: { stroke: "#06b6d4", strokeWidth: 2 }
  },

  {
    id: "e3-4",
    source: "3",
    target: "4",
    animated: true,
    style: { stroke: "#10b981", strokeWidth: 2 }
  },

  {
    id: "e4-5",
    source: "4",
    target: "5",
    animated: true,
    label: "YES",
    style: { stroke: "#8b5cf6", strokeWidth: 2 }
  },

  {
    id: "e4-6",
    source: "4",
    target: "6",
    animated: true,
    label: "NO",
    style: { stroke: "#f43f5e", strokeWidth: 2 }
  }
];

export default function WorkflowsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-[#0b1020] to-cyan-500/10 p-8">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />

        <div className="relative z-10">
          <div className="inline-flex rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-4 py-2 text-sm font-medium text-fuchsia-300">
            Visual Automation Builder
          </div>

          <h1 className="mt-5 text-5xl font-black tracking-tight text-white">
            Workflow Builder
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
            Design advanced Instagram automation flows visually with triggers,
            replies, DMs, conditions, and lead qualification.
          </p>
        </div>
      </div>

      {/* Flow Canvas */}
      <div className="overflow-hidden rounded-[36px] border border-white/10 bg-[#0b1020]/90 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Instagram DM Funnel
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Live automation workflow preview
            </p>
          </div>

          <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
            Active Workflow
          </div>
        </div>

        <div style={{ height: "760px" }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
          >
            <Background
              gap={22}
              size={1.2}
              color="#ffffff20"
            />

            <MiniMap
              pannable
              zoomable
              style={{
                background: "#0f172a",
                borderRadius: 16
              }}
            />

            <Controls />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}