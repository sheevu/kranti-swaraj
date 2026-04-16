import { db, Lead } from "@/lib/db";
import { getGeminiResponse } from "@/lib/gemini";

export class CRMService {
  /**
   * List all leads with optional filtering
   */
  static async listLeads(status?: string): Promise<Lead[]> {
    try {
      const leads = await db.getLeads();
      if (status) {
        return leads.filter((l) => l.status === status);
      }
      return leads;
    } catch (error) {
      console.error("CRM: Failed to fetch leads", error);
      return [];
    }
  }

  /**
   * Add a new lead to CRM
   */
  static async addLead(
    name: string,
    phone: string,
    city: string,
    interest: string
  ): Promise<Lead | null> {
    try {
      const lead = await db.addLead({
        name,
        phone,
        city,
        interest,
        status: "NEW",
      });
      return lead;
    } catch (error) {
      console.error("CRM: Failed to add lead", error);
      return null;
    }
  }

  /**
   * Get CRM dashboard statistics
   */
  static async getDashboardStats() {
    try {
      const stats = await db.getDashboardStats();
      return {
        totalLeads: stats.totalLeads,
        wonLeads: stats.wonLeads,
        pendingLeads: stats.totalLeads - stats.wonLeads,
      };
    } catch (error) {
      console.error("CRM: Failed to fetch stats", error);
      return {
        totalLeads: 0,
        wonLeads: 0,
        pendingLeads: 0,
      };
    }
  }

  /**
   * Get AI-generated follow-up suggestions for a lead
   */
  static async getFollowUpSuggestions(lead: Lead): Promise<string[]> {
    try {
      const prompt = `
        Lead Info:
        - Name: ${lead.name}
        - Interest: ${lead.interest}
        - Current Status: ${lead.status}
        - City: ${lead.city}

        Generate 3 specific, actionable follow-up steps in Hindi/Hinglish format. 
        Return as JSON array: ["step1", "step2", "step3"]
      `;

      const response = await getGeminiResponse(prompt, "general");
      const parsed = JSON.parse(response);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("CRM: Failed to generate suggestions", error);
      return [
        "Kal fir se call karein",
        "WhatsApp pe message bhejein",
        "Special offer dikhaye",
      ];
    }
  }

  /**
   * Mark a lead as won
   */
  static async markLeadWon(leadId: string): Promise<boolean> {
    try {
      // TODO: Implement in DB layer
      console.log(`Lead ${leadId} marked as WON`);
      return true;
    } catch (error) {
      console.error("CRM: Failed to mark lead as won", error);
      return false;
    }
  }
}
