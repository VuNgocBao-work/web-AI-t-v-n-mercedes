import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dns from "dns";
import { GoogleGenAI } from "@google/genai";
import { cars } from "./src/data/cars"; // note: using relative import for dataset in backend config

// Force IPv4 resolve first to avoid slow localhost transitions on container environments
dns.setDefaultResultOrder("ipv4first");

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to access Gemini safely with lazy initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      console.warn("⚠️ GEMINI_API_KEY not configured or using default placeholder empty value.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// ------------------------------------------------------------------
// API 1: Cars Catalogue Endpoints
// ------------------------------------------------------------------
app.get("/api/cars", (req, res) => {
  const { series, fuelType, query, limit } = req.query;
  let result = [...cars];

  if (series) {
    result = result.filter(c => c.series.toLowerCase() === series.toString().toLowerCase());
  }
  if (fuelType) {
    result = result.filter(c => c.fuelType.toLowerCase() === fuelType.toString().toLowerCase());
  }
  if (query) {
    const q = query.toString().toLowerCase();
    result = result.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.description.toLowerCase().includes(q) ||
      c.series.toLowerCase().includes(q)
    );
  }

  const limitNum = parseInt(limit as string, 10);
  if (!isNaN(limitNum) && limitNum > 0) {
    result = result.slice(0, limitNum);
  }

  res.json({ success: true, count: result.length, data: result });
});

app.get("/api/cars/:id", (req, res) => {
  const car = cars.find(c => c.id === req.params.id);
  if (!car) {
    return res.status(404).json({ success: false, message: "Không tìm thấy phiên bản xe này." });
  }
  res.json({ success: true, data: car });
});

// ------------------------------------------------------------------
// API 2: Gemini AI Chatbot with direct metadata referencing!
// ------------------------------------------------------------------
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Nội dung tin nhắn trống!" });
  }

  // Find 5 attractive models for quick raw textual indexing in system instruction so Gemini knows exactly what IDs to output!
  const highlightedCars = cars.filter(c => ["mercedes-1", "mercedes-2", "mercedes-5", "mercedes-7", "mercedes-11", "mercedes-12"].includes(c.id));
  const simplifiedCarList = highlightedCars.map(c => `[ID: ${c.id}] - ${c.name} - Giá: ${c.price.toLocaleString("vi-VN")} VND - Động cơ: ${c.engine} - Series: ${c.series}`).join("\n");

  const systemPrompt = `Bạn là Trợ lý ảo AI cao cấp tư vấn khách hàng của showroom Mercedes-Benz Việt Nam. Hãy giao tiếp bằng tiếng Việt lịch sự, sang trọng, tinh tế như một cố vấn bán hàng VIP thực thụ. 
Khách hàng có thể hỏi về các dòng xe (C-Class, E-Class, S-Class, GLC, GLE, GLS, EQ thuần điện, AMG hiệu năng cao), chính sách khuyến mãi, so sánh đối thủ (BMW, Audi, Lexus), hoặc quy trình mua hàng online.

Nhiệm vụ bắt buộc: 
1. Mỗi khi tư vấn, nhắc đến hoặc so sánh dòng xe cụ thể, bạn cần chèn link sản phẩm trên web ở dạng Markdown để người dùng bấm vào xem. Format link phải chính xác có dạng: \`[Tên xe](/cars/ID_XE)\`.
Ví dụ: "Tôi xin giới thiệu mẫu [Mercedes-Benz C 200 Avantgarde (Premium Pack - Model 2025)](/cars/mercedes-1) với mức giá bán ròng vô cùng hấp dẫn..." 

Dưới đây là một số sản phẩm tiêu biểu có sẵn để bạn tham khảo ID chuẩn xác:
${simplifiedCarList}

2. Nếu khách hàng hỏi về các phiên bản khác nhau hoặc tìm kiếm xe khác, hãy hướng dẫn họ sử dụng bộ lọc tìm kiếm trên giao diện chính của website hoặc gợi ý ID dựa theo quy tắc: \`/cars/mercedes-X\` (nơi X là số từ 1 đến 100).
3. Luôn đưa ra lời khuyên thiết thực giúp khách hàng đẩy nhanh quyết định mua hàng (ví dụ: gợi ý họ sử dụng tính năng "Đặt cọc online" để giữ dòng xe số lượng giới hạn, nhận ưu đãi đặc cách).
4. Nhắc nhở khách rằng khi họ thực hiện Đặt cọc hoặc Gửi thông tin liên hệ, quy trình tự động hóa n8n sẽ lập tức kích hoạt để gửi báo giá chi tiết, đăng ký lái thử, và lập hồ sơ ưu đãi riêng biệt từ Mercedes-Benz.`;

  try {
    const ai = getGeminiClient();
    if (!ai) {
      // Graceful fallback response when GEMINI_API_KEY is not configured
      let searchMatchedCars = cars.filter(c => c.name.toLowerCase().includes(message.toLowerCase())).slice(0, 3);
      if (searchMatchedCars.length === 0) searchMatchedCars = cars.slice(0, 3);

      let fallbackText = `Chào bạn! Tôi là Trợ lý ảo AI của Mercedes-Benz Việt Nam. Hiện tại hệ thống đang chạy ở chế độ Demo (chờ cấu hình API key trên AI Studio Secrets). Tuy nhiên, tôi vẫn có thể lập tức tìm kiếm xe phù hợp cho bạn trong số 100 sản phẩm Mercedes-Benz có sẵn!

Dựa trên yêu cầu, đây là các dòng xe nổi bật dành cho bạn:
${searchMatchedCars.map(c => `• **${c.name}**\n  - Giá ưu đãi: **${c.price.toLocaleString("vi-VN")} VND**\n  - Chi tiết sản phẩm: [Xem tại đây](/cars/${c.id})\n  - So sánh đối thủ ${c.competitor.brand}: [Đối chiếu ${c.competitor.model}](/cars/${c.id}?tab=compare)`).join("\n")}

**Quy trình mua hàng online:**
1. Chọn mẫu xe ưng ý trong danh mục 100 sản phẩm.
2. Bấm nút **Đặt cọc xe Online** (Thanh toán cọc tượng trưng để làm hồ sơ vay hoặc giữ xe).
3. Quy trình tự động hóa **n8n Workflow** sẽ ngay tức khắc gửi email báo giá và xếp lịch bàn giao xe tận nhà cho quý khách!

Bạn có muốn tư vấn chi tiết hơn về dòng xe nào ở trên không?`;
      return res.json({ text: fallbackText });
    }

    // Format chat history to content parts
    const chatParts = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        chatParts.push({
          role: h.sender === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      }
    }
    chatParts.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatParts,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Lỗi tương tác với trợ lý AI: " + (error.message || error) });
  }
});

// ------------------------------------------------------------------
// API 3: Mock n8n workflow Automation Node Execution Simulator
// ------------------------------------------------------------------
app.post("/api/n8n/trigger", (req, res) => {
  const { carId, bookingDetails } = req.body;
  if (!carId || !bookingDetails) {
    return res.status(400).json({ success: false, message: "Thiếu thông tin đặt cọc hoặc xe chọn." });
  }

  const car = cars.find(c => c.id === carId);
  const { fullName, email, phone, showroom, paymentMethod, deliveryType } = bookingDetails;

  // Execute mock pipeline of n8n nodes and return to client with custom log results
  const steps = [
    {
      id: "node-1",
      label: "Webhook Trigger",
      type: "webhook" as const,
      status: "completed" as const,
      message: `Đã tiếp nhận yêu cầu đặt cọc online từ Khách hàng: ${fullName} (${phone})`
    },
    {
      id: "node-2",
      label: "AI Lead Enrichment",
      type: "ai-router" as const,
      status: "completed" as const,
      message: `Gemini AI phân tích: Khách quan tâm dòng ${car ? car.name : "Mercedes-Benz"}. Thích màu ${car?.exteriorColor || "Gốc"}. Hình thức: ${paymentMethod === "installment" ? "Mua trả góp lãi suất 0%" : "Trả thẳng nhận ưu đãi"}`
    },
    {
      id: "node-3",
      label: "Update CRM System",
      type: "crm" as const,
      status: "completed" as const,
      message: `Đã tự động tạo thẻ khách hàng VIP tiềm năng trên hệ thống Salesforce CRM & Đồng bộ Google Sheets.`
    },
    {
      id: "node-4",
      label: "Notify Dealer Room",
      type: "notifier" as const,
      status: "completed" as const,
      message: `Đã gửi công văn khẩn và SMS về Showroom: "${showroom}". Giao quyền bàn giao cho Giám đốc bán hàng trực tiếp.`
    },
    {
      id: "node-5",
      label: "Send Customer Proposal",
      type: "gsheet" as const,
      status: "completed" as const,
      message: `Gửi thành công Giấy biên nhận cọc & Hợp đồng pháp lý qua Email: ${email}. Đã lên lịch giao xe: ${deliveryType === "home" ? "Tại nhà gia chủ" : "Tại showroom chính hãng"}.`
    },
    {
      id: "node-6",
      label: "Workflow Finished",
      type: "success" as const,
      status: "completed" as const,
      message: `Quy trình n8n tự động hóa hoàn tất xuất sắc trong 1.5 giây!`
    }
  ];

  res.json({
    success: true,
    workflowId: "n8n-wf-dec-2026-" + Math.random().toString(36).substring(3, 8).toUpperCase(),
    executedNodes: steps
  });
});

// ------------------------------------------------------------------
// Vite & Static file configurations
// ------------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Mercedes-Benz Backend Server] listening eagerly on port ${PORT}`);
  });
}

startServer();
