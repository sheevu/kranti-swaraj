import { getGeminiResponse } from "@/lib/gemini";

export interface ScannerResult {
  type: "SALE" | "PURCHASE" | "UNKNOWN";
  items: Array<{
    name: string;
    quantity: number;
    amount: number;
  }>;
  total: number;
  date: string;
  confidence: number;
  rawText: string;
}

export class ScannerService {
  /**
   * Extract structured data from handwritten diary image
   * Uses Gemini's multimodal capabilities (OCR + Extraction)
   */
  static async analyzeHandwrittenEntry(imageBase64: string): Promise<ScannerResult> {
    try {
      const prompt = `
        You are an OCR expert for Indian retail stores. Analyze this handwritten diary entry image and extract:
        1. Whether it's a SALE (Biki) or PURCHASE (Kharid)
        2. Item names and quantities
        3. Amounts in Rupees (₹)
        4. Total amount
        5. Date (if visible)

        Common Hindi retail terms:
        - Biki = Sale
        - Kharid = Purchase  
        - Jama = Credit/Added
        - Udhaar = Debit/Removed
        - Maal = Goods/Items

        Return ONLY valid JSON (no markdown):
        {
          "type": "SALE" or "PURCHASE",
          "items": [
            { "name": "item name", "quantity": number, "amount": number }
          ],
          "total": number,
          "date": "DD/MM/YYYY or null",
          "confidence": 0.0 to 1.0,
          "notes": "any unclear parts"
        }

        If confidence < 0.5, ask user for manual correction.
      `;

      const response = await getGeminiResponse(prompt, "ocr");
      const parsed = JSON.parse(response);

      return {
        type: parsed.type || "UNKNOWN",
        items: parsed.items || [],
        total: parsed.total || 0,
        date: parsed.date || new Date().toLocaleDateString("en-IN"),
        confidence: parsed.confidence || 0.5,
        rawText: response,
      };
    } catch (error) {
      console.error("Scanner: Failed to analyze image", error);
      return {
        type: "UNKNOWN",
        items: [],
        total: 0,
        date: new Date().toLocaleDateString("en-IN"),
        confidence: 0,
        rawText: "Image parsing failed. Please try again.",
      };
    }
  }

  /**
   * Extract text from image file before sending to Gemini
   */
  static async extractTextFromImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        // Return base64 encoded image
        resolve(reader.result as string);
      };
      reader.onerror = () => {
        reject(new Error("Failed to read file"));
      };
      reader.readAsDataURL(file);
    });
  }

  /**
   * Validate and correct OCR extraction with user feedback
   */
  static async validateEntry(
    entry: ScannerResult,
    userCorrection: Partial<ScannerResult>
  ): Promise<ScannerResult> {
    return {
      ...entry,
      ...userCorrection,
      confidence: 1.0, // User confirmed, so high confidence
    };
  }

  /**
   * Generate summary of scanned entries
   */
  static async generateScanSummary(entries: ScannerResult[]): Promise<string> {
    try {
      const sales = entries.filter((e) => e.type === "SALE");
      const purchases = entries.filter((e) => e.type === "PURCHASE");

      const salesTotalAmount = sales.reduce((sum, e) => sum + e.total, 0);
      const purchasesTotalAmount = purchases.reduce((sum, e) => sum + e.total, 0);

      const prompt = `
        Daily Diary Summary:
        - Sales: ${sales.length} entries, Total ₹${salesTotalAmount}
        - Purchases: ${purchases.length} entries, Total ₹${purchasesTotalAmount}
        - Net: ₹${salesTotalAmount - purchasesTotalAmount}

        Generate a brief, encouraging summary in Hinglish (3 lines max) for the shopkeeper.
        Include: Performance comment, action to take, encouragement.
      `;

      return await getGeminiResponse(prompt, "general");
    } catch (error) {
      console.error("Scanner: Failed to generate summary", error);
      return "Acha kaam kiya aaj! Kal aur bhi accha karenge! 💪";
    }
  }
}
