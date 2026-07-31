import { Bot, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AIInsights() {
  const insights = [
    {
      text: "Cement stock will last approximately 4 days.",
      type: "warning",
    },
    {
      text: "Villa Phase 2 is progressing on schedule.",
      type: "success",
    },
    {
      text: "Rain is forecast this week. Consider rescheduling concrete work.",
      type: "warning",
    },
  ];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <Bot className="text-blue-600" />
        <h2 className="text-xl font-bold">AI Insights</h2>
      </div>

      <div className="space-y-4">
        {insights.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
          >
            {item.type === "warning" ? (
              <AlertTriangle className="mt-1 text-yellow-500" size={20} />
            ) : (
              <CheckCircle2 className="mt-1 text-green-500" size={20} />
            )}

            <p className="text-slate-600">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}