"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface Props {
  leverTotals: {
    downgrade: number;
    caching: number;
    batch: number;
    routing: number;
    committedCapacity: number;
  };
}

export default function LeverChart({ leverTotals }: Props) {
  const data = [
    { name: "Downgrade", savings: Number(leverTotals.downgrade.toFixed(2)) },
    { name: "Caching", savings: Number(leverTotals.caching.toFixed(2)) },
    { name: "Batch", savings: Number(leverTotals.batch.toFixed(2)) },
    { name: "Routing", savings: Number(leverTotals.routing.toFixed(2)) },
    { name: "Meterline -20%", savings: Number(leverTotals.committedCapacity.toFixed(2)) },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">
        Monthly Savings by Optimization Lever ($)
      </h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(val: number) => `$${val.toFixed(2)}`} />
            <Bar dataKey="savings" fill="#4f46e5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
