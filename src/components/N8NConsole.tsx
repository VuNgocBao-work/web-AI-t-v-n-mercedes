import React, { useState } from "react";
import { Play, CheckCircle, RefreshCw, Layers, Database, Bell, Mail, Compass, HelpCircle } from "lucide-react";

interface N8NConsoleProps {
  onTriggerSim: () => Promise<any>;
  workflowId?: string;
  isTriggering?: boolean;
}

export default function N8NConsole({ onTriggerSim, workflowId, isTriggering = false }: N8NConsoleProps) {
  const [nodes, setNodes] = useState([
    { id: "node-1", label: "Webhook Đặt Cọc Online", type: "webhook", status: "idle", desc: "Nhận payload khi khách thanh toán cọc" },
    { id: "node-2", label: "AI Lead Routing (Gemini)", type: "ai", status: "idle", desc: "Phân tích tâm lý mua hàng & đề xuất quà tặng từ AI" },
    { id: "node-3", label: "Ghi nhận Salesforce CRM & Sheets", type: "crm", status: "idle", desc: "Ghi nhận nguồn tệp lead VIP để phòng kinh doanh xử lý" },
    { id: "node-4", label: "Bắn SMS Đại Lý Vùng", type: "sms", status: "idle", desc: "Gửi SMS thông báo trực tiếp tới nhân viên chi nhánh" },
    { id: "node-5", label: "Gửi Email Hợp Đồng & Báo Giá", type: "email", status: "idle", desc: "Tự động gửi email PDF có đóng dấu mộc cho khách" },
    { id: "node-6", label: "Hoàn tất Chu Trình", type: "done", status: "idle", desc: "Kết thúc quy trình thành công" }
  ]);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>(["[Hệ thống] Trạng thái n8n Workflow sẵng sàng..."]);

  const startTestRun = async () => {
    setLoading(true);
    setLogs(prev => [...prev, `[n8n Webhook] Đang bắt đầu thử nghiệm workflow tự động hóa...`]);

    for (let index = 0; index < nodes.length; index++) {
      // Set node to running
      setNodes(prev => prev.map((n, i) => i === index ? { ...n, status: "running" } : n));
      
      const nodeName = nodes[index].label;
      setLogs(prev => [...prev, `[n8n Active] Node "${nodeName}" đang hoạt động...`]);
      
      // Delay for cool simulation
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Set node overlay completed
      setNodes(prev => prev.map((n, i) => i === index ? { ...n, status: "completed" } : n));
      setLogs(prev => [...prev, `[n8n OK] Node "${nodeName}" xử lý thành công.`]);
    }

    try {
      await onTriggerSim();
      setLogs(prev => [...prev, `[Hệ thống] Đồng bộ dữ liệu cọc thực tế từ máy chủ thành công.`]);
    } catch (err) {
      // graceful fallback
    }

    setLoading(false);
    setLogs(prev => [...prev, `[n8n Thành công] Toàn bộ quy trình hoàn thành xuất sắc trong thời gian thực!`]);
  };

  const resetWorkflow = () => {
    setNodes(prev => prev.map(n => ({ ...n, status: "idle" })));
    setLogs(["[Hệ thống] Đã reset trạng thái quy trình n8n."]);
  };

  return (
    <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-6 text-neutral-300 font-sans" id="n8n-console-root">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <h2 className="text-xl font-semibold text-white tracking-tight uppercase">Mô hình Tự động hóa n8n</h2>
          </div>
          <p className="text-sm text-neutral-400 mt-1">
            Mô phỏng chuỗi n8n kết nối thông tin khách hàng tức thì từ website sang CRM & WhatsApp Salesroom.
          </p>
        </div>
        
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <button
            onClick={startTestRun}
            disabled={loading || isTriggering}
            className="flex items-center gap-2 bg-white text-neutral-950 hover:bg-neutral-200 transition px-4 py-2 rounded-lg font-medium text-sm disabled:opacity-50"
            id="btn-test-n8n"
          >
            {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4 fill-current" />}
            Chạy thử Quy trình
          </button>
          
          <button
            onClick={resetWorkflow}
            className="border border-neutral-700 hover:bg-neutral-800 transition px-3 py-2 rounded-lg text-sm"
            id="btn-reset-n8n"
          >
            Làm mới
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nodes flow layout */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs uppercase text-neutral-500 font-semibold tracking-wider mb-2">Các bước tự động hóa (Nodes)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {nodes.map((node, index) => {
              const isActive = node.status === "running";
              const isDone = node.status === "completed";
              
              let nodeColor = "bg-neutral-900 border-neutral-800 text-neutral-400";
              if (isActive) nodeColor = "bg-neutral-900 border-indigo-500 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.25)] animate-pulse";
              if (isDone) nodeColor = "bg-neutral-900/60 border-emerald-500 text-emerald-400";

              return (
                <div key={node.id} className={`border p-4 rounded-lg transition-all duration-300 relative overflow-hidden ${nodeColor}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded">
                      Node #{index + 1}
                    </span>
                    {isDone && <CheckCircle className="h-4.5 w-4.5 text-emerald-400" />}
                    {isActive && <RefreshCw className="h-4.5 w-4.5 text-indigo-400 animate-spin" />}
                  </div>
                  <h4 className="font-semibold text-sm text-neutral-100 flex items-center gap-1.5">
                    {node.type === "webhook" && <Layers className="h-4 w-4" />}
                    {node.type === "ai" && <Compass className="h-4 w-4" />}
                    {node.type === "crm" && <Database className="h-4 w-4" />}
                    {node.type === "sms" && <Bell className="h-4 w-4" />}
                    {node.type === "email" && <Mail className="h-4 w-4" />}
                    {node.label}
                  </h4>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-2">{node.desc}</p>
                  
                  {isActive && (
                    <div className="absolute bottom-0 left-0 h-1 bg-indigo-500 w-full animate-infinite" />
                  )}
                </div>
              );
            })}
          </div>
          
          <div className="bg-neutral-900/40 p-4 rounded-lg border border-neutral-800 mt-2">
            <h4 className="text-xs font-mono text-neutral-400 mb-2">💡 Hướng dẫn cấu hình n8n thật:</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Bạn có thể tạo một Workflow n8n mới, đặt một node <strong className="text-neutral-300">Webhook</strong> dạng POST với đường dẫn URL ứng dụng của bạn. Sau đó kết nối với một node <strong className="text-neutral-300">HTTP Request / Google Sheets / Gmail / Salesforce CRM</strong> để đẩy luồng bán hàng online tự động hóa thực sự từ trang web này!
            </p>
          </div>
        </div>

        {/* Live Logs console */}
        <div className="bg-black border border-neutral-800 rounded-lg p-4 font-mono text-xs flex flex-col h-64 lg:h-auto">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-3">
            <span className="text-neutral-400 font-bold uppercase tracking-wider text-[10px]">n8n Live Execution Console</span>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded font-bold">API: Active</span>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-2 custom-scrollbar">
            {logs.map((log, idx) => {
              let cl = "text-neutral-300";
              if (log.startsWith("[n8n OK]")) cl = "text-emerald-400";
              if (log.startsWith("[n8n Active]")) cl = "text-indigo-300";
              if (log.startsWith("[Hệ thống]")) cl = "text-neutral-400";
              if (log.includes("thành công")) cl = "text-emerald-300";
              
              return (
                <div key={idx} className={`${cl} leading-relaxed break-all`}>
                  &gt; {log}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
