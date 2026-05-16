"use client";

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  addEdge,
  Connection,
  Edge,
  Node,
  useEdgesState,
  useNodesState
} from "reactflow";

import "reactflow/dist/style.css";

import {
  MessageCircle,
  MousePointerClick,
  GitBranch,
  Tag,
  UserCheck,
  Mail
} from "lucide-react";

import { useCallback } from "react";

const initialNodes: Node[] = [
  {
    id: "trigger",
    type: "default",
    position: { x: 80, y: 80 },
    data: {
      label: (
        <WorkflowCard
          icon={<MousePointerClick size={18} />}
          title="TRIGGER"
          subtitle="Comment on Reel"
          color="from-fuchsia-500 to-pink-500"
        />
      )
    }
  },

  {
    id: "reply",
    position: { x: 420, y: 80 },
    data: {
      label: (
        <WorkflowCard
          icon={<MessageCircle size={18} />}
          title="PUBLIC REPLY"
          subtitle='Sent you a DM!'
          color="from-cyan-500 to-blue-500"
        />
      )
    }
  },

  {
    id: "dm",
    position: { x: 760, y: 80 },
    data: {
      label: (
        <WorkflowCard
          icon={<MessageCircle size={18} />}
          title="INSTAGRAM DM"
          subtitle="Mens or Womens styles?"
          color="from-violet-500 to-fuchsia-500"
        />
      )
    }
  },

  {
    id: "tag-men",
    position: { x: 1120, y: -30 },
    data: {
      label: (
        <WorkflowCard
          icon={<Tag size={18} />}
          title="TAG USER"
          subtitle="Menswear"
          color="from-emerald-500 to-green-500"
        />
      )
    }
  },

  {
    id: "tag-women",
    position: { x: 1120, y: 180 },
    data: {
      label: (
        <WorkflowCard
          icon={<Tag size={18} />}
          title="TAG USER"
          subtitle="Womenswear"
          color="from-pink-500 to-rose-500"
        />
      )
    }
  },

  {
    id: "condition",
    position: { x: 1460, y: 80 },
    data: {
      label: (
        <WorkflowCard
          icon={<GitBranch size={18} />}
          title="CONDITION"
          subtitle="Is Following?"
          color="from-amber-500 to-orange-500"
        />
      )
    }
  },

  {
    id: "email",
    position: { x: 1820, y: -40 },
    data: {
      label: (
        <WorkflowCard
          icon={<Mail size={18} />}
          title="REQUEST EMAIL"
          subtitle="Get Coupon Code"
          color="from-sky-500 to-cyan-500"
        />
      )
    }
  },

  {
    id: "follow",
    position: { x: 1820, y: 220 },
    data: {
      label: (
        <WorkflowCard
          icon={<UserCheck size={18} />}
          title="FOLLOW REQUIRED"
          subtitle="Follow page first"
          color="from-red-500 to-orange-500"
        />
      )
    }
  }
];

const initialEdges: Edge[] = [
  {
    id: "e1",
    source: "trigger",
    target: "reply",
    animated: true
  },

  {
    id: "e2",
    source: "reply",
    target: "dm",
    animated: true
  },

  {
    id: "e3",
    source: "dm",
    target: "tag-men",
    label: "Men"
  },

  {
    id: "e4",
    source: "dm",
    target: "tag-women",
    label: "Women"
  },

  {
    id: "e5",
    source: "tag-men",
    target: "condition",
    animated: true
  },

  {
    id: "e6",
    source: "tag-women",
    target: "condition",
    animated: true
  },

  {
    id: "e7",
    source: "condition",
    target: "email",
    label: "YES"
  },

  {
    id: "e8",
    source: "condition",
    target: "follow",
    label: "NO"
  }
];

function WorkflowCard({
  icon,
  title,
  subtitle,
  color
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div
      className="
        min-w-[260px]
        rounded-3xl
        border
        border-white/10
        bg-[#0b1020]
        p-5
        shadow-2xl
        shadow-black/30
        backdrop-blur-xl
      "
    >
      <div className="flex items-start gap-4">
        <div
          className={`
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            ${color}
            text-white
            shadow-lg
          `}
        >
          {icon}
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-400">
            {title}
          </p>

          <h3 className="mt-1 text-lg font-bold text-white">
            {subtitle}
          </h3>
        </div>
      </div>
    </div>
  );
}

export function WorkflowBuilder() {
  const [nodes, setNodes, onNodesChange] =
    useNodesState(initialNodes);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Edge | Connection) =>
      setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div
      className="
        h-[85vh]
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-[#050816]
      "
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background gap={20} size={1} />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}