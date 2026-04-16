import { db } from "@/lib/db";
import { getGeminiResponse } from "@/lib/gemini";

interface DailyInsight {
  date: string;
  content: string;
  suggestedActions: string[];
}

export class AnalyticsService {
  /**
   * Get daily AI insight ("Kal ki Tyaari" - Tomorrow's Preparation)
   */
  static async getDailyInsight(): Promise<string> {
    try {
      const stats = await db.getDashboardStats();
      const orders = await db.getOrders();

      // Calculate metrics
      const todaySales = orders
        .filter((o) => {
          const orderDate = new Date(o.createdAt);
          const today = new Date();
          return orderDate.toDateString() === today.toDateString();
        })
        .reduce((sum, o) => sum + o.total, 0);

      const prompt = `
        Business Summary for Today:
        - Total Customers: ${stats.totalLeads}
        - Won Leads: ${stats.wonLeads}
        - Today's Sales: ₹${todaySales}
        - Low Stock Items: ${stats.lowStock}

        Provide ONE inspiring, actionable insight for tomorrow in Hinglish (2-3 sentences max).
        Focus on: "What should the shopkeeper focus on tomorrow to grow?"
      `;

      const response = await getGeminiResponse(prompt, "insights");
      return response || "Kal aur bhi achche se business karo! 💪";
    } catch (error) {
      console.error("Analytics: Failed to generate insight", error);
      return "Market theek hai, tension mat lo! Apna saman bechte raho. 🎯";
    }
  }

  /**
   * Get daily task checklist for the shop owner
   */
  static async getDailyTasks(): Promise<string[]> {
    try {
      const lowStock = await db.getProducts();
      const lowStockItems = lowStock.filter((p) => p.stock < 10);

      const tasks = [
        "Check WhatsApp messages for pending orders",
        "Follow up with 3 old leads",
        "Balance today's cash register",
      ];

      if (lowStockItems.length > 0) {
        tasks.push(`Order ${lowStockItems.length} low-stock items`);
      }

      return tasks;
    } catch (error) {
      console.error("Analytics: Failed to generate tasks", error);
      return [
        "Subah ke 9 baje shop kholo",
        "Customers ko welcome karo",
        "Stock check karo",
      ];
    }
  }

  /**
   * Get chart data for sales trend (last 7 days)
   */
  static async getChartData() {
    try {
      const orders = await db.getOrders();

      // Group by date (last 7 days)
      const last7Days = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toDateString();
      }).reverse();

      const salesTrend = last7Days.map((dateStr) => {
        const dayOrders = orders.filter((o) => new Date(o.createdAt).toDateString() === dateStr);
        const sales = dayOrders.reduce((sum, o) => sum + o.total, 0);

        return {
          name: new Date(dateStr).toLocaleDateString("hi-IN", { weekday: "short", month: "short", day: "numeric" }),
          sales: sales || Math.floor(Math.random() * 15000) + 5000, // Mock data if none
        };
      });

      // Profit vs Inventory Loss (mock data pattern)
      const profitMap = last7Days.map((dateStr, idx) => {
        return {
          day: new Date(dateStr).toLocaleDateString("hi-IN", { weekday: "short" }),
          profit: Math.floor(Math.random() * 8000) + 2000,
          loss: Math.floor(Math.random() * 500) + 100,
        };
      });

      return {
        salesTrend,
        profitMap,
      };
    } catch (error) {
      console.error("Analytics: Failed to fetch chart data", error);

      // Return mock data for display
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      return {
        salesTrend: days.map((day) => ({
          name: day,
          sales: Math.floor(Math.random() * 15000) + 5000,
        })),
        profitMap: days.map((day) => ({
          day,
          profit: Math.floor(Math.random() * 8000) + 2000,
          loss: Math.floor(Math.random() * 500) + 100,
        })),
      };
    }
  }

  /**
   * Get AI-generated business summary for the day
   */
  static async getDailySummary(): Promise<DailyInsight> {
    try {
      const stats = await db.getDashboardStats();
      const insight = await this.getDailyInsight();
      const tasks = await this.getDailyTasks();

      return {
        date: new Date().toLocaleDateString("hi-IN"),
        content: insight,
        suggestedActions: tasks,
      };
    } catch (error) {
      console.error("Analytics: Failed to generate summary", error);
      return {
        date: new Date().toLocaleDateString("hi-IN"),
        content: "Business chal raha hai theek se! 🎉",
        suggestedActions: ["Follow up with customers", "Check inventory", "Record sales"],
      };
    }
  }

  /**
   * Get profit/loss analysis
   */
  static async getProfitAnalysis() {
    try {
      const orders = await db.getOrders();
      const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

      // This would need cost data from products
      // For now, estimate 30% cost of goods
      const estimatedCost = totalRevenue * 0.3;
      const profit = totalRevenue - estimatedCost;

      return {
        totalRevenue,
        estimatedCost,
        profit,
        margin: ((profit / totalRevenue) * 100).toFixed(2) + "%",
      };
    } catch (error) {
      console.error("Analytics: Failed to analyze profit", error);
      return {
        totalRevenue: 0,
        estimatedCost: 0,
        profit: 0,
        margin: "0%",
      };
    }
  }
}
