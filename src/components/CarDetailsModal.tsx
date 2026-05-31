import React, { useState } from "react";
import { Car } from "../types";
import { X, ShieldCheck, HelpCircle, Check, Award, Compass, Sparkles, ShoppingBag, CreditCard } from "lucide-react";

interface CarDetailsModalProps {
  car: Car | null;
  onClose: () => void;
  onAddToCart: (car: Car, extColor: string, intColor: string) => void;
  onDirectDeposit: (car: Car, extColor: string, intColor: string) => void;
}

export default function CarDetailsModal({ car, onClose, onAddToCart, onDirectDeposit }: CarDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<"specs" | "features" | "competitor" | "promo">("specs");
  
  // Luxury interactive configuration values
  const [selectedExterior, setSelectedExterior] = useState("Đen Obsidian");
  const [selectedInterior, setSelectedInterior] = useState("Da Nappa Đen");

  if (!car) return null;

  const exteriorColors = ["Đen Obsidian", "Trắng Polar", "Xám Graphite", "Xanh Cavansite", "Đỏ Hyacinth"];
  const interiorColors = ["Da Nappa Đen", "Da Artico Nâu Espresso", "Da Artico Vàng Silk", "Da Nappa Đỏ Thể Thao"];

  const handleAddToCart = () => {
    onAddToCart(car, selectedExterior, selectedInterior);
  };

  const handleDirectDeposit = () => {
    onDirectDeposit(car, selectedExterior, selectedInterior);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex justify-end font-sans transition-all duration-300">
      {/* Background click close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main slide-over container */}
      <div 
        className="relative w-full max-w-2xl bg-neutral-950 border-l border-neutral-800 text-neutral-300 flex flex-col h-full shadow-2xl z-10 animate-slide-in"
        id={`modal-details-${car.id}`}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-neutral-800 p-4 md:p-6 bg-neutral-900/60">
          <div>
            <span className="text-xs font-mono tracking-widest text-indigo-400 font-bold uppercase bg-indigo-500/10 px-2 py-0.5 rounded">
              Dòng xe {car.series}
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1" id="car-detail-title">
              {car.name}
            </h2>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition"
            aria-label="Đóng cửa sổ"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Scrollable content body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Car Image with Referrer Policy and Luxury overlay */}
          <div className="relative aspect-video rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900">
            <img 
              src={car.image} 
              alt={car.name}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {car.inStock ? (
              <span className="absolute top-4 left-4 bg-emerald-500 text-neutral-950 px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider shadow">
                Sẵn xe giao ngay ({car.stockCount} chiếc)
              </span>
            ) : (
              <span className="absolute top-4 left-4 bg-amber-500 text-neutral-950 px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider shadow">
                Nhận đặt hàng lịch bàn giao sớm
              </span>
            )}
            
            <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent p-4 rounded-lg">
              <span className="text-xs text-neutral-400">Giá bán ròng (Đã gồm VAT & Ưu đãi):</span>
              <div className="text-2xl font-bold text-white font-sans">{car.price.toLocaleString("vi-VN")} đ</div>
            </div>
          </div>

          {/* Interactive Styling Customization */}
          <div className="p-4 border border-neutral-800 rounded-xl bg-neutral-900/40 space-y-4">
            <h3 className="text-xs uppercase font-bold text-neutral-400 tracking-wider flex items-center gap-1">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              Cá nhân hóa Ngoại thất & Nội thất
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Exterior Colors */}
              <div>
                <span className="text-xs text-neutral-400 block mb-2">Màu sơn Ngoại thất (Metallic paint):</span>
                <div className="flex flex-wrap gap-2">
                  {exteriorColors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedExterior(color)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border transition ${
                        selectedExterior === color
                          ? "bg-white text-neutral-950 font-bold border-white"
                          : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:border-neutral-700"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interior Colors */}
              <div>
                <span className="text-xs text-neutral-400 block mb-2">Màu da Nội thất (Premium Leather):</span>
                <div className="flex flex-wrap gap-2">
                  {interiorColors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedInterior(color)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border transition ${
                        selectedInterior === color
                          ? "bg-white text-neutral-950 font-bold border-white"
                          : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:border-neutral-700"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tabs for Specification Detail */}
          <div className="border-b border-neutral-800">
            <nav className="flex gap-4" aria-label="Tabs">
              {(["specs", "features", "competitor", "promo"] as const).map(tab => {
                let label = "Thông số";
                if (tab === "features") label = "Trang bị";
                if (tab === "competitor") label = "Đấu thủ";
                if (tab === "promo") label = "Chính sách";

                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-xs md:text-sm font-semibold uppercase tracking-wider border-b-2 transition ${
                      activeTab === tab
                        ? "border-white text-white font-bold"
                        : "border-transparent text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tab Content Panels */}
          <div className="min-h-48">
            {activeTab === "specs" && (
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="border border-neutral-800 p-3 rounded-lg">
                  <span className="text-neutral-500 block">Động cơ (Engine Series)</span>
                  <span className="text-white font-bold text-sm block mt-0.5">{car.engine}</span>
                </div>
                <div className="border border-neutral-800 p-3 rounded-lg">
                  <span className="text-neutral-500 block">Công suất (Horsepower)</span>
                  <span className="text-white font-bold text-sm block mt-0.5">{car.horsepower} Hp</span>
                </div>
                <div className="border border-neutral-800 p-3 rounded-lg">
                  <span className="text-neutral-500 block">Mô-men xoắn (Torque)</span>
                  <span className="text-white font-bold text-sm block mt-0.5">{car.torque} Nm</span>
                </div>
                <div className="border border-neutral-800 p-3 rounded-lg">
                  <span className="text-neutral-500 block">Khả năng tăng tốc (0-100 km/h)</span>
                  <span className="text-white font-bold text-sm block mt-0.5">{car.acceleration}</span>
                </div>
                <div className="border border-neutral-800 p-3 rounded-lg">
                  <span className="text-neutral-500 block">Tốc độ tối đa</span>
                  <span className="text-white font-bold text-sm block mt-0.5">{car.topSpeed} km/h</span>
                </div>
                <div className="border border-neutral-800 p-3 rounded-lg">
                  <span className="text-neutral-500 block">Hộp số trang bị</span>
                  <span className="text-white font-bold text-sm block mt-0.5">{car.transmission}</span>
                </div>
                <div className="col-span-2 border border-neutral-800 p-3 rounded-lg">
                  <span className="text-neutral-500 block">Mô tả đặc tính</span>
                  <span className="text-neutral-300 block mt-1 leading-relaxed text-justify">{car.description}</span>
                </div>
              </div>
            )}

            {activeTab === "features" && (
              <ul className="space-y-2.5 text-xs">
                {car.features.map((feat, index) => (
                  <li key={index} className="flex items-start gap-2.5 bg-neutral-900/50 p-3 rounded-lg border border-neutral-800/60">
                    <Check className="h-4 w-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-300">{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === "competitor" && (
              <div className="border border-neutral-800 rounded-xl overflow-hidden bg-neutral-950 text-xs">
                <div className="bg-neutral-900 p-3 font-semibold text-white border-b border-neutral-800 flex justify-between items-center">
                  <span>Đối thủ trực tiếp: {car.competitor.brand} {car.competitor.model}</span>
                  <span className="bg-amber-500/10 text-amber-400 font-mono text-[10px] px-2 py-0.5 rounded uppercase font-bold">So Kèo</span>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex justify-between border-b border-neutral-900 pb-2">
                    <span className="text-neutral-500">Giá bán đối thủ:</span>
                    <span className="text-neutral-300 font-bold">{car.competitor.price.toLocaleString("vi-VN")} đ</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-2">
                    <span className="text-neutral-500">Động cơ đối thủ:</span>
                    <span className="text-neutral-300 font-semibold">{car.competitor.engine}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-2">
                    <span className="text-neutral-500">Công suất:</span>
                    <span className="text-neutral-300 font-semibold">{car.competitor.horsepower} Hp <span className="text-neutral-500">vs {car.horsepower} Hp</span></span>
                  </div>
                  <p className="text-neutral-400 text-justify text-[11px] mt-2 italic leading-relaxed">
                    "{car.competitor.description}"
                  </p>
                </div>
              </div>
            )}

            {activeTab === "promo" && (
              <div className="space-y-4 text-xs">
                <div className="bg-indigo-950/20 border border-indigo-500/20 p-4 rounded-xl">
                  <h4 className="font-bold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Award className="h-4.5 w-4.5" />
                    Đặc quyền mua hàng trực tuyến
                  </h4>
                  <ul className="space-y-2 text-neutral-400 list-disc list-inside mt-2 leading-relaxed">
                    <li>Miễn phí kiểm tra & phủ phủ sáp bóng ngoại thất trước khi bàn giao nhà.</li>
                    <li>Hỗ trợ thực hiện thủ tục đăng ký xe, nộp thuế trước bạ online thông qua chuyên viên.</li>
                    <li>Khóa cọc giữ xe trên hệ thống 10 ngày (Được hoàn cọc 100% nếu từ bỏ ý định mua).</li>
                  </ul>
                </div>
                
                <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl">
                  <span className="text-neutral-500 block uppercase font-bold text-[10px] tracking-wider">Ưu đãi độc quyền của dòng xe này:</span>
                  <p className="text-white font-medium text-sm mt-1 leading-relaxed">
                    {car.promo}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer sticky buy actions */}
        <div className="border-t border-neutral-800 p-4 md:p-6 bg-neutral-900/80 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="text-center sm:text-left">
            <span className="text-xs text-neutral-500 block uppercase font-semibold">Cọc online tượng trưng:</span>
            <span className="text-lg font-bold text-white font-sans">{car.bookingFee.toLocaleString("vi-VN")} đ</span>
            <span className="text-[10px] text-neutral-400 block mt-0.5">Để kích hoạt n8n tự động hóa ưu đãi</span>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleAddToCart}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 border border-neutral-700 hover:bg-neutral-800 hover:border-neutral-600 transition text-white px-4 py-3 rounded-lg text-sm font-medium"
              id="btn-add-to-cart-modal"
            >
              <ShoppingBag className="h-4 w-4" />
              Thêm giỏ hàng
            </button>
            <button
              onClick={handleDirectDeposit}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition text-white px-5 py-3 rounded-lg text-sm font-bold shadow-[0_4px_15px_rgba(99,102,241,0.25)]"
              id="btn-direct-cọc"
            >
              <CreditCard className="h-4 w-4" />
              Đặt cọc Online
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
