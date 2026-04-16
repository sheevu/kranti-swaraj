import { db, Product, Order } from "@/lib/db";
import { getGeminiResponse } from "@/lib/gemini";

export class StoreService {
  /**
   * Get all products with stock levels
   */
  static async getProducts(): Promise<Product[]> {
    try {
      return await db.getProducts();
    } catch (error) {
      console.error("Store: Failed to fetch products", error);
      return [];
    }
  }

  /**
   * Get inventory statistics
   */
  static async getInventoryStats() {
    try {
      const products = await db.getProducts();
      const lowStock = products.filter((p) => p.stock < 10).length;

      return {
        totalItems: products.length,
        lowStock,
        outOfStock: products.filter((p) => p.stock === 0).length,
        totalValue: products.reduce((sum, p) => sum + p.price * p.stock, 0),
      };
    } catch (error) {
      console.error("Store: Failed to fetch inventory stats", error);
      return {
        totalItems: 0,
        lowStock: 0,
        outOfStock: 0,
        totalValue: 0,
      };
    }
  }

  /**
   * Get low stock items that need reordering
   */
  static async getLowStockItems(): Promise<Product[]> {
    try {
      const products = await db.getProducts();
      return products.filter((p) => p.stock < 10).sort((a, b) => a.stock - b.stock);
    } catch (error) {
      console.error("Store: Failed to fetch low stock items", error);
      return [];
    }
  }

  /**
   * Update product stock level
   */
  static async updateStock(productId: string, amount: number): Promise<boolean> {
    try {
      await db.updateStock(productId, amount);
      return true;
    } catch (error) {
      console.error("Store: Failed to update stock", error);
      return false;
    }
  }

  /**
   * Get reordering suggestions from AI
   */
  static async getReorderingSuggestions(): Promise<string[]> {
    try {
      const lowStock = await this.getLowStockItems();

      if (lowStock.length === 0) {
        return ["Sab kuch theek hai! Stock acha hai."];
      }

      const prompt = `
        Low stock items:
        ${lowStock.map((p) => `- ${p.name}: ${p.stock} units left`).join("\n")}

        Provide 3 actionable reordering suggestions in Hindi/Hinglish.
        Return as JSON array: ["suggestion1", "suggestion2", "suggestion3"]
      `;

      const response = await getGeminiResponse(prompt, "general");
      const parsed = JSON.parse(response);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Store: Failed to generate suggestions", error);
      return [
        "Kum stock vale items ko order karein",
        "Supplier ko call karein aaj",
        "Fast-moving items ko priority de",
      ];
    }
  }

  /**
   * Record a new order
   */
  static async createOrder(productId: string, quantity: number, total: number): Promise<Order | null> {
    try {
      const order = await db.createOrder({
        productId,
        quantity,
        total,
      });

      // Decrease stock
      await db.updateStock(productId, -quantity);

      return order;
    } catch (error) {
      console.error("Store: Failed to create order", error);
      return null;
    }
  }

  /**
   * Get recent orders
   */
  static async getRecentOrders(limit: number = 10): Promise<Order[]> {
    try {
      const orders = await db.getOrders();
      return orders.slice(0, limit);
    } catch (error) {
      console.error("Store: Failed to fetch orders", error);
      return [];
    }
  }
}
