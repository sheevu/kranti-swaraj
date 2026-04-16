import { getGeminiResponse } from "@/lib/gemini";
import { StoreService } from "@/lib/services/store.service";
import { AgentRequest, AgentResponse, BaseAgent } from "./types";

export class StoreAgent implements BaseAgent {
  type = 'STORE' as const;

  async process(request: AgentRequest): Promise<AgentResponse> {
    try {
      const query = request.query.toLowerCase();

      // Intent detection
      let intent = "general_store";
      if (query.includes("stock") || query.includes("maal")) {
        intent = "check_stock";
      } else if (query.includes("low") || query.includes("kum") || query.includes("order")) {
        intent = "low_stock_alert";
      } else if (query.includes("order") || query.includes("bik")) {
        intent = "process_order";
      } else if (query.includes("inventory") || query.includes("count")) {
        intent = "inventory_overview";
      }

      // Process based on intent
      let content = "";
      let data = {};

      switch (intent) {
        case "check_stock":
          const products = await StoreService.getProducts();
          const count = products.length;
          content = `Aapke paas ${count} different products hain. Low stock wale items dekhne ke liye "Low stock" boliye.`;
          data = { totalProducts: count };
          break;

        case "low_stock_alert":
          const lowStockItems = await StoreService.getLowStockItems();
          const reorderSuggestions = await StoreService.getReorderingSuggestions();
          
          if (lowStockItems.length === 0) {
            content = "Shukar hai! Koi bhi item low stock mein nahi hai. Stock achcha hai! ✅";
          } else {
            content = `⚠️ ${lowStockItems.length} items low stock mein hain:\n\n${lowStockItems
              .map((item) => `• ${item.name}: ${item.stock} units\n`)
              .join("")}\n\nKya karna chahiye:\n${reorderSuggestions.map((s, i) => `${i + 1}. ${s}`).join("\n")}`;
          }
          data = { lowStockItems, suggestions: reorderSuggestions };
          break;

        case "inventory_overview":
          const stats = await StoreService.getInventoryStats();
          content = `📦 Inventory Status:\n- Total Items: ${stats.totalItems}\n- Low Stock: ${stats.lowStock}\n- Out of Stock: ${stats.outOfStock}\n- Total Value: ₹${stats.totalValue.toLocaleString("en-IN")}\n\nSab theek hai! Focus karo business growth par! 🎯`;
          data = stats;
          break;

        case "process_order":
          content = "Order kaise chahiye? Batao:\n- Kaunsi product?\n- Kitna quantity?\n- Total amount?\n\nSystem mein add kar dunga!";
          break;

        default:
          content = `Store inventory manage karne mein madad kar sakta hoon:\n- Stock check karo\n- Low stock items dekhao\n- Reorder suggestions\n- Inventory overview\n\nKya chahiye?`;
      }

      return {
        agent: 'STORE',
        intent,
        content,
        data,
        suggestedActions: [
          "Check stock levels",
          "View low stock items",
          "Reorder suggestions",
          "Inventory report",
        ],
      };
    } catch (error) {
      console.error("Store Agent Error:", error);
      return {
        agent: 'STORE',
        intent: 'error',
        content: "Store mein problem aa gai. Ek baar baad mein try karein.",
        data: { error: String(error) },
      };
    }
  }
}
