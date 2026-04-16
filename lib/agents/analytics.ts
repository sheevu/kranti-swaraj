import { getGeminiResponse } from "@/lib/gemini";
import { AnalyticsService } from "@/lib/services/analytics.service";
import { AgentRequest, AgentResponse, BaseAgent } from "./types";

export class AnalyticsAgent implements BaseAgent {
  type = 'ANALYTICS' as const;

  async process(request: AgentRequest): Promise<AgentResponse> {
    try {
      const query = request.query.toLowerCase();

      // Intent detection
      let intent = "general_analytics";
      if (query.includes("today") || query.includes("aaj")) {
        intent = "daily_summary";
      } else if (query.includes("profit") || query.includes("loss") || query.includes("faida")) {
        intent = "profit_analysis";
      } else if (query.includes("trend") || query.includes("insight")) {
        intent = "trends";
      } else if (query.includes("tomorrow") || query.includes("kal")) {
        intent = "tomorrow_plan";
      }

      // Process based on intent
      let content = "";
      let data = {};

      switch (intent) {
        case "daily_summary":
          const summary = await AnalyticsService.getDailySummary();
          content = `📊 Aaj ka Summary (${summary.date}):\n\n${summary.content}\n\n📋 Kal ke liye:\n${summary.suggestedActions
            .map((action, i) => `${i + 1}. ${action}`)
            .join("\n")}`;
          data = summary;
          break;

        case "profit_analysis":
          const profitData = await AnalyticsService.getProfitAnalysis();
          content = `💰 Profit & Loss Analysis:\n- Revenue: ₹${profitData.totalRevenue.toLocaleString("en-IN")}\n- Estimated Cost: ₹${profitData.estimatedCost.toLocaleString(
            "en-IN"
          )}\n- Net Profit: ₹${profitData.profit.toLocaleString("en-IN")}\n- Margin: ${profitData.margin}\n\n${
            profitData.profit > 5000
              ? "Bahut achcha! Profit badhane ke liye marketing karo! 🎉"
              : "Focus karo better pricing aur cost management par! 📈"
          }`;
          data = profitData;
          break;

        case "tomorrow_plan":
          const insight = await AnalyticsService.getDailyInsight();
          const tasks = await AnalyticsService.getDailyTasks();
          content = `🎯 Kal ki Tyaari (Tomorrow's Plan):\n\n💡 AI Insight:\n${insight}\n\n📋 Checklist:\n${tasks
            .map((task, i) => `${i + 1}. ${task}`)
            .join("\n")}\n\nShubho Kamna! 🙏`;
          data = { insight, tasks };
          break;

        case "trends":
          const chartData = await AnalyticsService.getChartData();
          const latestSales = chartData.salesTrend[chartData.salesTrend.length - 1];
          content = `📈 Sales Trends (Last 7 Days):\n\nAaj ka sales: ₹${latestSales.sales.toLocaleString(
            "en-IN"
          )}\n\nTrend: ${latestSales.sales > 8000 ? "📈 Badhta ja raha hai!" : "📉 Thoda down hai, promotion do!"}\n\nDetailed chart CRM dashboard mein dekho.`;
          data = chartData;
          break;

        default:
          content = `Analytics se business insights mil sakate hain:\n- Aaj ka summary\n- Profit/Loss analysis\n- Sales trends\n- Tomorrow's plan\n\nKya jaanna hai?`;
      }

      return {
        agent: 'ANALYTICS',
        intent,
        content,
        data,
        suggestedActions: [
          "Daily summary",
          "Profit analysis",
          "View trends",
          "Tomorrow's plan",
        ],
      };
    } catch (error) {
      console.error("Analytics Agent Error:", error);
      return {
        agent: 'ANALYTICS',
        intent: 'error',
        content: "Analytics mein problem aa gai. Ek baar baad mein try karein.",
        data: { error: String(error) },
      };
    }
  }
}
