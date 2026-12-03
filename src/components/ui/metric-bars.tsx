"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Point = { label: string; value: number };

export function MetricBars({ points, unit, decimals = 0, name }: { points: Point[]; unit: string; decimals?: number; name: string }) {
  const nf = new Intl.NumberFormat("es-CO", { maximumFractionDigits: decimals });
  const max = Math.max(...points.map((p) => p.value));
  const raw = max / 4, pow = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / pow;
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * pow;
  const ticks = Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => i * step);
  return (
    <div className="mb-chart" role="img" aria-label={`${name}: ${points.map((p) => `${p.label} ${nf.format(p.value)}`).join(", ")}`}>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={points} margin={{ top: 22, right: 8, left: 0, bottom: 0 }} barCategoryGap="22%">
          <CartesianGrid vertical={false} stroke="#11111418" />
          <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: "#11111440" }} tick={{ fontSize: 12, fill: "#111110b3" }} />
          <YAxis width={46} domain={[0, ticks[ticks.length - 1]]} ticks={ticks}tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#111110a0" }} tickFormatter={(v) => nf.format(v as number)} />
          <Tooltip cursor={{ fill: "#11111408" }} formatter={(v) => [`${nf.format(v as number)} ${unit}`, name]} contentStyle={{ borderRadius: 10, border: "1px solid #11111426", fontSize: 12 }} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} isAnimationActive>
            {points.map((p, i) => <Cell key={p.label} fill={i === points.length - 1 ? "#58a700" : "#c9c8bd"} />)}
            <LabelList dataKey="value" position="top" formatter={(v: number) => nf.format(v)} style={{ fontSize: 12, fontWeight: 700, fill: "#111110" }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
