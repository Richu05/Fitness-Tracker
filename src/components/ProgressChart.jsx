import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Mock weekly data
const data = [
  { day: "Mon", steps: 5000, sleep: 6 },
  { day: "Tue", steps: 7200, sleep: 7 },
  { day: "Wed", steps: 6800, sleep: 6.5 },
  { day: "Thu", steps: 8000, sleep: 8 },
  { day: "Fri", steps: 9000, sleep: 7.2 },
  { day: "Sat", steps: 10000, sleep: 8.1 },
  { day: "Sun", steps: 7500, sleep: 7.8 },
];

export default function ProgressChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="steps" stroke="#3b82f6" strokeWidth={2} />
        <Line type="monotone" dataKey="sleep" stroke="#10b981" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}
