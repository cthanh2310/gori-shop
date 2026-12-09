"use client";

// Simulates a heavy livestream player. In a real app (Upt-Live) this is the
// video SDK (hls.js, video.js, an IVS/Agora player…), often hundreds of KB.
// Here the weight comes from recharts, used for a live "viewers" chart.
import { useEffect, useState } from "react";
import { Box, Chip, Typography } from "@mui/material";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

type Point = { t: number; viewers: number };

export default function LivePlayer() {
  const [points, setPoints] = useState<Point[]>([{ t: 0, viewers: 120 }]);

  useEffect(() => {
    const id = setInterval(() => {
      setPoints((prev) => {
        const last = prev[prev.length - 1];
        const viewers = Math.max(50, last.viewers + Math.round((Math.random() - 0.4) * 20));
        return [...prev.slice(-29), { t: last.t + 1, viewers }];
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const current = points[points.length - 1];

  return (
    <Box sx={{ position: "absolute", inset: 0, bgcolor: "black", color: "white", p: 2 }}>
      <Chip label="● LIVE" color="error" size="small" />
      <Typography variant="body2" sx={{ mt: 1 }}>
        {current.viewers} viewers · {current.t}s
      </Typography>
      <Box sx={{ position: "absolute", left: 16, right: 16, bottom: 16, height: "40%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points}>
            <YAxis hide domain={["dataMin - 10", "dataMax + 10"]} />
            <Line dataKey="viewers" stroke="#ff5252" dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}
