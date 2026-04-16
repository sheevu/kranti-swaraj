import { getGeminiResponse } from "@/lib/gemini";
import { CRMService } from "@/lib/services/crm.service";
import { AgentRequest, AgentResponse, BaseAgent } from "./types";

export class CRMAgent implements BaseAgent {
  type = 'CRM' as const;

  async process(request: AgentRequest): Promise<AgentResponse> {
    try {
      const query = request.query.toLowerCase();

      // Intent detection
      let intent = "general_crm";
      if (query.includes("naya") || query.includes("add") || query.includes("lead")) {
        intent = "add_lead";
      } else if (query.includes("list") || query.includes("dekho") || query.includes("show")) {
        intent = "list_leads";
      } else if (query.includes("follow") || query.includes("call")) {
        intent = "follow_up";
      } else if (query.includes("status") || query.includes("progress")) {
        intent = "check_status";
      }

      // Process based on intent
      let content = "";
      let data = {};

      switch (intent) {
        case "add_lead":
          content = "Naya lead add karne ke liye, bataiye: Naam, Phone number, City, aur kyaa interest hai?";
          break;

        case "list_leads":
          const leads = await CRMService.listLeads();
          const statsForList = await CRMService.getDashboardStats();
          content = `Aapke paas ${statsForList.totalLeads} total leads hain. ${statsForList.wonLeads} safal hain aur ${statsForList.pendingLeads} pending hain. Detailed list dekhne ke liye CRM dashboard par jaaye.`;
          data = statsForList;
          break;

        case "follow_up":
          const allLeads = await CRMService.listLeads("IN_TALK");
          const suggestions = allLeads.length > 0 
            ? await CRMService.getFollowUpSuggestions(allLeads[0])
            : ["Sabko call karein", "WhatsApp karein", "Special offer batayen"];
          content = `Follow-up tips:\n${suggestions.map((s, i) => `${i + 1}. ${s}`).join("\n")}`;
          data = { suggestions };
          break;

        case "check_status":
          const status = await CRMService.getDashboardStats();
          content = `Current CRM Status:\n- Kul Grahak: ${status.totalLeads}\n- Safal Deals: ${status.wonLeads}\n- Pending: ${status.pendingLeads}\n\nAcha chal raha hai! Ek aur push do! 💪`;
          data = status;
          break;

        default:
          content = `CRM ke bare me puchh rahe ho? Main customers aur leads ko manage karta hoon. Kya karna hai?\n- Lead add karo\n- Leads dekhao\n- Follow-up suggestions\n- Status check`;
      }

      return {
        agent: 'CRM',
        intent,
        content,
        data,
        suggestedActions: [
          "Add new lead",
          "View all leads",
          "Schedule follow-up",
          "Check lead status",
        ],
      };
    } catch (error) {
      console.error("CRM Agent Error:", error);
      return {
        agent: 'CRM',
        intent: 'error',
        content: "CRM mein problem aa gai. Ek baar baad mein try karein.",
        data: { error: String(error) },
      };
    }
  }
}
