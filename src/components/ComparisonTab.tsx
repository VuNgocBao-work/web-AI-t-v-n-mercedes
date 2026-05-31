import React, { useState } from "react";
import { Car } from "../types";
import { Scale, Check, ChevronsRight, Award, Zap, ShieldAlert, Sparkles } from "lucide-react";

interface ComparisonTabProps {
  carsList: Car[];
}

export default function ComparisonTab({ carsList }: ComparisonTabProps) {
  // Let's filter distinct basic models to make standard select clean
  const uniqueSeriesList = Array.from(new Set(carsList.map(c => c.series)));
  
  const [selectedSeries, setSelectedSeries] = useState(uniqueSeriesList[0] || "C-Class");
  const filteredCars = carsList.filter(c => c.series === selectedSeries);
  
  const [selectedCarId, setSelectedCarId] = useState(filteredCars[0]?.id || carsList[0]?.id || "");
  const selectedCar = carsList.find(c => c.id === selectedCarId) || carsList[0];

  const handleSeriesChange = (series: string) => {
    setSelectedSeries(series);
    const related = carsList.filter(c => c.series === series);
    if (related.length > 0) {
      setSelectedCarId(related[0].id);
    }
  };

  if (!selectedCar) return null;

  const comp = selectedCar.competitor;

  // Compute who wins specific specs for smart highlighting
  const priceAdvantage = selectedCar.price <= comp.price ? "mercedes" : "competitor";
  const powerAdvantage = selectedCar.horsepower > comp.horsepower ? "mercedes" : selectedCar.horsepower < comp.horsepower ? "competitor" : "tie";
  const accelerationValueMerc = parseFloat(selectedCar.acceleration);
  const accelerationValueComp = parseFloat(comp.acceleration);
  const accelAdvantage = accelerationValueMerc < accelerationValueComp ? "mercedes" : accelerationValueMerc > accelerationValueComp ? "competitor" : "tie";

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-neutral-300 font-sans" id="comparison-root">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded">
            Đấu trí Công nghệ & Động cơ
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-2 flex items-center gap-2">
            <Scale className="h-6 w-6 text-white" />
            So Sánh Đối Thủ Cạnh Tranh
          </h2>
          <p className="text-sm text-neutral-400 mt-1">
            Bản so sánh thông số kỹ thuật chi tiết giữa Mercedes-Benz chính hãng Việt Nam và các đối thủ tương ứng.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {uniqueSeriesList.map(series => (
            <button
              key={series}
              onClick={() => handleSeriesChange(series)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${
                selectedSeries === series
                  ? "bg-white text-neutral-950 font-bold"
                  : "bg-neutral-800 hover:bg-neutral-700 text-neutral-300"
              }`}
              id={`tab-series-comp-${series}`}
            >
              {series}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        {/* Left Side: Select specific product variation and summary */}
        <div className="md:col-span-1 space-y-4">
          <div>
            <label className="text-xs text-neutral-400 font-semibold uppercase tracking-wider mb-1.5 block">
              Chọn phiên bản:
            </label>
            <select
              value={selectedCarId}
              onChange={(e) => setSelectedCarId(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              id="select-car-comparison"
            >
              {filteredCars.map(car => (
                <option key={car.id} value={car.id}>
                  {car.name.replace("Mercedes-Benz ", "")}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-neutral-950/60 p-4 border border-neutral-800 rounded-lg text-xs space-y-3">
            <h4 className="font-bold text-neutral-200 flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-500" />
              Đánh giá chung độc quyền:
            </h4>
            <p className="text-neutral-400 leading-relaxed text-justify">
              Mercedes-Benz dòng <span className="font-semibold text-white">{selectedCar.series}</span> luôn sở hữu nền tảng công nghệ hỗ trợ lái an toàn tân tiến hơn đối thủ, cùng với thế mạnh về hệ thống đèn pha đỉnh cao và giá trị thanh khoản hàng đầu thị trường chuyển nhượng Việt Nam.
            </p>
            <div className="border-t border-neutral-800 pt-3">
              <span className="text-[10px] text-neutral-500 block font-mono">CHƯƠNG TRÌNH KHUYẾN MÃI HIỆN TẠI:</span>
              <p className="text-[11px] text-indigo-400 font-semibold mt-1 leading-relaxed">
                {selectedCar.promo}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Comparative specs table */}
        <div className="md:col-span-3 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
          <div className="grid grid-cols-3 bg-neutral-900 border-b border-neutral-800 p-4 text-center items-center">
            <div className="text-left font-semibold text-xs text-neutral-400 uppercase tracking-wider">Thông số cốt lõi</div>
            <div className="font-bold text-sm text-white flex flex-col items-center">
              <span className="text-[9px] text-neutral-500 font-semibold uppercase tracking-widest">Đại diện chính hãng</span>
              <span className="text-center truncate max-w-[150px] md:max-w-xs">{selectedCar.name.split("(")[0]}</span>
            </div>
            <div className="font-bold text-sm text-neutral-300 flex flex-col items-center">
              <span className="text-[9px] text-neutral-500 font-semibold uppercase tracking-widest">{comp.brand} Đối thủ</span>
              <span>{comp.brand} {comp.model}</span>
            </div>
          </div>

          <div className="divide-y divide-neutral-900 text-xs">
            {/* Price Row */}
            <div className="grid grid-cols-3 p-4 items-center text-center">
              <div className="text-left text-neutral-400 font-medium font-sans">Giá bán niêm yết</div>
              <div className={`font-bold text-sm ${priceAdvantage === "mercedes" ? "text-emerald-400 font-sans" : "text-white"}`}>
                {selectedCar.price.toLocaleString("vi-VN")} đ
                {priceAdvantage === "mercedes" && <span className="block text-[8px] uppercase tracking-wider font-semibold text-emerald-500">Tối ưu hơn</span>}
              </div>
              <div className={`font-bold text-sm ${priceAdvantage === "competitor" ? "text-emerald-400 font-sans" : "text-neutral-400"}`}>
                {comp.price.toLocaleString("vi-VN")} đ
                {priceAdvantage === "competitor" && <span className="block text-[8px] uppercase tracking-wider font-semibold text-emerald-500">Tối ưu hơn</span>}
              </div>
            </div>

            {/* Engine Row */}
            <div className="grid grid-cols-3 p-4 items-center text-center">
              <div className="text-left text-neutral-400 font-medium">Hệ truyền động / Động cơ</div>
              <div className="text-white font-semibold">{selectedCar.engine}</div>
              <div className="text-neutral-400">{comp.engine}</div>
            </div>

            {/* Horsepower Row */}
            <div className="grid grid-cols-3 p-4 items-center text-center">
              <div className="text-left text-neutral-400 font-medium">Công suất tối đa</div>
              <div className={`font-bold ${powerAdvantage === "mercedes" ? "text-indigo-400 text-sm" : "text-white"}`}>
                {selectedCar.horsepower} mã lực
                {powerAdvantage === "mercedes" && (
                  <span className="inline-flex items-center gap-0.5 ml-1 bg-indigo-500/10 text-indigo-400 px-1 py-0.5 rounded text-[9px]">
                    <Zap className="h-2.5 w-2.5 fill-current" /> +{selectedCar.horsepower - comp.horsepower} Hp
                  </span>
                )}
              </div>
              <div className={`font-bold ${powerAdvantage === "competitor" ? "text-indigo-400 text-sm" : "text-neutral-400"}`}>
                {comp.horsepower} mã lực
                {powerAdvantage === "competitor" && (
                  <span className="inline-flex items-center gap-0.5 ml-1 bg-indigo-500/10 text-indigo-400 px-1 py-0.5 rounded text-[9px]">
                    <Zap className="h-2.5 w-2.5 fill-current" /> +{comp.horsepower - selectedCar.horsepower} Hp
                  </span>
                )}
              </div>
            </div>

            {/* Acceleration Row */}
            <div className="grid grid-cols-3 p-4 items-center text-center">
              <div className="text-left text-neutral-400 font-medium">Khả năng tăng tốc (0-100 km/h)</div>
              <div className={`font-bold ${accelAdvantage === "mercedes" ? "text-emerald-400" : "text-white"}`}>
                {selectedCar.acceleration.split(" ")[0]}
                {accelAdvantage === "mercedes" && <span className="block text-[8px] uppercase tracking-wider text-emerald-500 font-semibold">Nhanh hơn</span>}
              </div>
              <div className={`font-bold ${accelAdvantage === "competitor" ? "text-emerald-400" : "text-neutral-400"}`}>
                {comp.acceleration}
                {accelAdvantage === "competitor" && <span className="block text-[8px] uppercase tracking-wider text-emerald-500 font-semibold">Nhanh hơn</span>}
              </div>
            </div>

            {/* Torque / Gear Row */}
            <div className="grid grid-cols-3 p-4 items-center text-center">
              <div className="text-left text-neutral-400 font-medium">Hộp số trang bị</div>
              <div className="text-white font-medium">{selectedCar.transmission}</div>
              <div className="text-neutral-400">Tự động cao cấp</div>
            </div>

            {/* Fuel Row */}
            <div className="grid grid-cols-3 p-4 items-center text-center">
              <div className="text-left text-neutral-400 font-medium">Loại năng lượng sử dụng</div>
              <div className="text-indigo-400 font-semibold">{selectedCar.fuelType}</div>
              <div className="text-neutral-400">Xăng tiêu chuẩn</div>
            </div>

            {/* Verdict summary comparison text */}
            <div className="p-4 bg-neutral-900/40">
              <span className="text-[10px] text-neutral-500 block font-semibold uppercase tracking-wider mb-1">Luận điểm phân tích của chuyên gia</span>
              <p className="text-neutral-300 leading-relaxed italic text-justify text-[11px]">
                "{comp.description}"
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Visual note */}
      <div className="flex items-center gap-2 mt-4 bg-neutral-950/40 p-3.5 border border-neutral-800/80 rounded-lg text-xs text-neutral-400">
        <Sparkles className="h-4.5 w-4.5 text-indigo-400 flex-shrink-0" />
        <span>
          <strong>Lưu ý:</strong> Dữ liệu thông số được dẫn chiếu từ bảng thông số nhà sản xuất cung cấp tại thị trường Việt Nam năm 2026. Một số phiên bản Mercedes lắp ráp trong nước sẽ hưởng đặc cách bảo hành lâu dài hơn nhập khẩu tư nhân.
        </span>
      </div>
    </div>
  );
}
