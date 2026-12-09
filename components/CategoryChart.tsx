"use client";

// The chart library (recharts) is heavy, so this component lives in its own
// file and the home page loads it with next/dynamic: it ends up in a separate
// JS chunk instead of the first bundle.
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type CategoryAverage = { category: string; avgPrice: number };

export default function CategoryChart({ data }: { data: CategoryAverage[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="avgPrice" fill="#1976d2" />
      </BarChart>
    </ResponsiveContainer>
  );
}
