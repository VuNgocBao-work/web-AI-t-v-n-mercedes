import React, { useState } from "react";
import { cars, showrooms } from "./data/cars";
import { Car, CartItem, BookingDetails } from "./types";
import ComparisonTab from "./components/ComparisonTab";
import CarDetailsModal from "./components/CarDetailsModal";
import N8NConsole from "./components/N8NConsole";
import Chatbot from "./components/Chatbot";

import { 
  ShieldCheck, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  ShoppingCart, 
  Trash2, 
  CheckCircle, 
  Info, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Globe, 
  Compass, 
  SlidersHorizontal,
  Home,
  HelpCircle,
  Truck
} from "lucide-react";

export default function App() {
  // Navigation tabs of Page-view: "showroom" | "comparison" | "n8n_info" | "cart"
  const [activeTab, setActiveTab] = useState<"showroom" | "comparison" | "n8n_info" | "cart">("showroom");
  
  // Catalog State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeries, setSelectedSeries] = useState("Tất cả");
  const [selectedFuel, setSelectedFuel] = useState("Tất cả");
  const [selectedSort, setSelectedSort] = useState("featured"); // featured | low-high | high-low
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Shopping Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Selected car for info modal
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  // Booking details configuration
  const [bookingForm, setBookingForm] = useState<BookingDetails>({
    fullName: "",
    email: "",
    phone: "",
    showroom: showrooms[0],
    paymentMethod: "bank_transfer",
    deliveryType: "showroom"
  });

  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1); // 1: review, 2: info, 3: completed/automation
  const [n8nResult, setN8nResult] = useState<any>(null);
  const [n8nLoading, setN8nLoading] = useState(false);

  // Unique list of product series variants
  const seriesCategories = ["Tất cả", "C-Class", "E-Class", "S-Class", "GLC", "GLE", "GLS", "EQ", "AMG"];

  // Filter & Sort logic for exactly 100 products
  const filteredCars = cars.filter(car => {
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          car.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.engine.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSeries = selectedSeries === "Tất cả" || car.series === selectedSeries;
    const matchesFuel = selectedFuel === "Tất cả" || car.fuelType === selectedFuel;
    
    return matchesSearch && matchesSeries && matchesFuel;
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (selectedSort === "low-high") return a.price - b.price;
    if (selectedSort === "high-low") return b.price - a.price;
    return 0; // standard procedural
  });

  // Pagination calculation
  const totalItems = sortedCars.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedCars = sortedCars.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const resetPagination = () => {
    setCurrentPage(1);
  };

  // Chatbot quick-navigate interceptors
  const handleSelectCarFromId = (carId: string) => {
    const found = cars.find(c => c.id === carId);
    if (found) {
      setSelectedCar(found);
    }
  };

  // Cart operations
  const handleAddToCart = (car: Car, extColor: string, intColor: string) => {
    const existing = cart.find(item => item.car.id === car.id && item.exteriorColor === extColor && item.interiorColor === intColor);
    if (existing) {
      setCart(cart.map(item => 
        (item.car.id === car.id && item.exteriorColor === extColor && item.interiorColor === intColor)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { car, exteriorColor: extColor, interiorColor: intColor, quantity: 1 }]);
    }
    // Auto show toast effect/alert (gracefully on main app header)
    setActiveTab("cart");
    setSelectedCar(null);
  };

  const handleRemoveFromCart = (index: number) => {
    setCart(cart.filter((_, idx) => idx !== index));
  };

  const handleDirectDeposit = (car: Car, extColor: string, intColor: string) => {
    // Clear cart and add only this item for quick direct checkout
    setCart([{ car, exteriorColor: extColor, interiorColor: intColor, quantity: 1 }]);
    setCheckoutStep(1);
    setActiveTab("cart");
    setSelectedCar(null);
  };

  // Simulate remote trigger logic linking Cart & Customer to the actual server-side n8n simulations
  const triggerN8NWorkflow = async () => {
    if (cart.length === 0) return;
    setN8nLoading(true);
    try {
      const selectedItem = cart[0];
      const response = await fetch("/api/n8n/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carId: selectedItem.car.id,
          bookingDetails: bookingForm
        })
      });
      const data = await response.json();
      setN8nResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setN8nLoading(false);
    }
  };

  const executeOnlinePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep(3);
    await triggerN8NWorkflow();
  };

  const cartTotalBookingFee = cart.reduce((sum, item) => sum + (item.car.bookingFee * item.quantity), 0);
  const cartTotalVehiclePrice = cart.reduce((sum, item) => sum + (item.car.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-black text-neutral-200 flex flex-col font-sans select-none antialiased selection:bg-indigo-500 selection:text-white" id="main-app-container">
      
      {/* 1. Header Luxury Bar */}
      <header className="sticky top-0 z-30 border-b border-neutral-900 bg-black/90 backdrop-blur" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Representation */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveTab("showroom"); resetPagination(); }}>
            <div className="h-10 w-10 border-2 border-white rounded-full flex items-center justify-center p-1 hover:rotate-45 transition duration-500 bg-neutral-950">
              <span className="text-white text-xs font-bold font-mono">🌟</span>
            </div>
            <div>
              <h1 className="text-sm md:text-base font-bold text-white uppercase tracking-widest font-sans">Mercedes-Benz</h1>
              <span className="text-[10px] text-neutral-400 uppercase tracking-widest block -mt-1 font-semibold">Online &amp; AI Assistant</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="hidden md:flex items-center gap-6 text-xs uppercase font-bold tracking-widest">
            <button
              onClick={() => { setActiveTab("showroom"); resetPagination(); }}
              className={`pb-1 hover:text-white transition border-b-2 ${activeTab === "showroom" ? "border-white text-white" : "border-transparent text-neutral-400"}`}
              id="nav-showroom"
            >
              Danh mục Xe
            </button>
            <button
              onClick={() => setActiveTab("comparison")}
              className={`pb-1 hover:text-white transition border-b-2 ${activeTab === "comparison" ? "border-white text-white" : "border-transparent text-neutral-400"}`}
              id="nav-comparison"
            >
              So sánh đối thủ
            </button>
          </nav>

          {/* Actions - Cart */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab("cart")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition text-xs font-semibold ${
                activeTab === "cart" 
                  ? "bg-white text-neutral-950 border-white font-bold" 
                  : "bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700"
              }`}
              id="btn-nav-cart"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Giỏ hàng cọc</span>
              {cart.length > 0 && (
                <span className="bg-indigo-600 text-white font-sans text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center animate-bounce">
                  {cart.reduce((s, i) => s + i.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 2. Page Content Router */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8" id="viewport-container">
        
        {/* VIEW 1: PRODUCT SHOWROOM */}
        {activeTab === "showroom" && (
          <div className="space-y-8 animate-fade-in" id="showroom-section">
            
            {/* Elegant Hero Slider banner */}
            <div className="relative rounded-2xl overflow-hidden border border-neutral-900 bg-neutral-950 p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6 overflow-hidden">
              <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500 via-neutral-950 to-black" />
              
              <div className="z-10 max-w-lg space-y-4">
                <span className="inline-flex items-center gap-1 bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/10">
                  <Globe className="h-3 w-3 text-indigo-400 animate-spin" />
                  Mercedes-Benz Digital Showroom 2026
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none">
                  PHONG THÁI DẪN ĐẦU.<br/>MUA XE ONLINE VIP.
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Trải nghiệm kỷ nguyên số hóa với danh mục 100 sản phẩm sẵn sàng giao ngay. Đặt cọc linh hoạt 10,000,000 VND - Cam kết hoàn cọc 100% trong 10 ngày nếu đổi ý!
                </p>
                <div className="flex flex-wrap gap-3 pt-2 justify-center md:justify-start">
                  <button 
                    onClick={() => { setSelectedSeries("EQ"); resetPagination(); }} 
                    className="bg-neutral-900 hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider px-4 py-2 border border-neutral-800 rounded-lg text-white transition"
                  >
                    Dòng EQ Thuần Điện
                  </button>
                  <button 
                    onClick={() => { setSelectedSeries("AMG"); resetPagination(); }} 
                    className="bg-neutral-900 hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider px-4 py-2 border border-neutral-800 rounded-lg text-white transition"
                  >
                    AMG Hiệu Năng Cao
                  </button>
                </div>
              </div>

              {/* Decorative Hero image placeholder representation */}
              <div className="relative w-full max-w-xs md:max-w-sm aspect-video rounded-xl bg-neutral-900 overflow-hidden border border-neutral-800 shadow-2xl z-10 flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=500" 
                  alt="Mercedes VIP" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-left">
                    <span className="text-[9px] uppercase font-bold text-neutral-400 block tracking-wider">Phiên bản nổi tiếng tháng này</span>
                    <span className="text-white font-bold text-xs uppercase font-sans">Maybach S 680 (Twin-Turbo V12)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 100 Products Advanced Filter Suite */}
            <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-900 space-y-4" id="filter-suite-container">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4.5 w-4.5 text-neutral-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-300">Bộ lọc thông minh tìm kiếm 100 sản phẩm</h3>
                </div>
                <span className="text-xs font-mono text-neutral-500">Tìm thấy: {totalItems} phiên bản</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                {/* Search query */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Search className="h-4 w-4 text-neutral-500" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); resetPagination(); }}
                    placeholder="Tìm tên xe, động cơ, thông số máy..."
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs rounded-lg pl-9 pr-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 placeholder-neutral-500 transition"
                    id="search-input-field"
                  />
                </div>

                {/* Series selector */}
                <div>
                  <select
                    value={selectedSeries}
                    onChange={(e) => { setSelectedSeries(e.target.value); resetPagination(); }}
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                    id="series-filter-dropdown"
                  >
                    <option value="Tất cả">Tất cả Phân Khúc</option>
                    <option value="C-Class">Sedan C-Class</option>
                    <option value="E-Class">Sedan E-Class</option>
                    <option value="S-Class">Sedan Siêu Sang S-Class</option>
                    <option value="GLC">SUV Đô thị GLC</option>
                    <option value="GLE">SUV 7 chỗ GLE</option>
                    <option value="GLS">Chuyên Cơ SUV GLS</option>
                    <option value="EQ">Xe Thuần Điện EQ</option>
                    <option value="AMG">Thể Thao Thượng Lưu AMG</option>
                  </select>
                </div>

                {/* Fuel selector */}
                <div>
                  <select
                    value={selectedFuel}
                    onChange={(e) => { setSelectedFuel(e.target.value); resetPagination(); }}
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                    id="fuel-filter-dropdown"
                  >
                    <option value="Tất cả">Mọi Động Cơ (Nhiên liệu)</option>
                    <option value="Xăng">Động cơ Xăng truyền thống</option>
                    <option value="Hybrid">Động cơ Mild-Hybrid tiên tiến</option>
                    <option value="Điện">Động cơ Thuần Điện (EV)</option>
                  </select>
                </div>

                {/* Sort selector */}
                <div>
                  <select
                    value={selectedSort}
                    onChange={(e) => { setSelectedSort(e.target.value); resetPagination(); }}
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs rounded-lg p-2.5 text-white focus:outline-none focus:border-indigo-500"
                    id="sort-filter-dropdown"
                  >
                    <option value="featured">Sắp xếp: Phổ Biến Nhất</option>
                    <option value="low-high">Sắp xếp: Giá từ thấp đến cao</option>
                    <option value="high-low">Sắp xếp: Giá từ cao đến thấp</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Car Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="showroom-grid">
              {paginatedCars.map(car => (
                <div 
                  key={car.id} 
                  className="bg-neutral-950 border border-neutral-900 rounded-xl overflow-hidden hover:border-neutral-700 transition duration-300 flex flex-col group relative"
                  id={`card-${car.id}`}
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-video bg-neutral-900 overflow-hidden">
                    <img 
                      src={car.image} 
                      alt={car.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {car.inStock ? (
                      <span className="absolute top-3 left-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                        Sẵn xe ({car.stockCount} xe)
                      </span>
                    ) : (
                      <span className="absolute top-3 left-3 bg-neutral-900/80 text-neutral-400 text-[9px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider">
                        Đặt hàng sớm
                      </span>
                    )}

                    {/* Quick series tag icon */}
                    <span className="absolute top-3 right-3 bg-black/60 text-white font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase">
                      {car.series}
                    </span>
                  </div>

                  {/* Body elements */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="text-xs text-neutral-400 font-mono font-bold uppercase tracking-wider">Model {car.name.includes("2026") ? "2026" : "2025"}</h4>
                      <h3 className="text-sm font-bold text-white tracking-tight mt-0.5 group-hover:text-indigo-400 transition truncate-clamp">
                        {car.name}
                      </h3>
                      
                      {/* Short spec beads */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        <span className="bg-neutral-900 text-neutral-400 text-[10px] px-2 py-0.5 rounded">
                          {car.engine.split(" ")[0]}
                        </span>
                        <span className="bg-neutral-900 text-neutral-400 text-[10px] px-2 py-0.5 rounded">
                          {car.horsepower} Hp
                        </span>
                        <span className="bg-neutral-900 text-neutral-400 text-[10px] px-2 py-0.5 rounded">
                          {car.fuelType}
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-neutral-900 pt-3 space-y-3">
                      <div>
                        <span className="text-[10px] text-neutral-500 block">Giá bán công bố (Đã gồm VAT):</span>
                        <span className="text-sm font-bold text-white font-sans">{car.price.toLocaleString("vi-VN")} đ</span>
                        <span className="text-[10px] text-indigo-400 block mt-0.5 truncate italic">
                          🎁 {car.promo.substring(0, 48)}...
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1.5">
                        <button
                          onClick={() => setSelectedCar(car)}
                          className="bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-bold py-2 px-2.5 rounded-lg border border-neutral-800 transition"
                          id={`btn-view-spec-${car.id}`}
                        >
                          Thông số chi tiết
                        </button>
                        <button
                          onClick={() => handleDirectDeposit(car, car.exteriorColor, car.interiorColor)}
                          className="bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-black py-2 px-2.5 rounded-lg transition"
                          id={`btn-cọc-${car.id}`}
                        >
                          Cọc Giữ Xe
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Elegant Pagination Buttons */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-neutral-900 pt-6" id="pagination-controls-row">
                <span className="text-xs text-neutral-500">
                  Hiển thị từ <strong className="text-white">{(currentPage - 1) * itemsPerPage + 1}</strong> đến <strong className="text-white">{Math.min(currentPage * itemsPerPage, totalItems)}</strong> trong tổng số <strong className="text-white">{totalItems}</strong> xe đa dạng cấu hình.
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition"
                    aria-label="Trang trước"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {[...Array(totalPages)].map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPage(idx + 1)}
                      className={`h-8 w-8 text-xs font-bold rounded-lg transition ${
                        currentPage === idx + 1
                          ? "bg-white text-neutral-950 font-sans"
                          : "border border-neutral-800 text-neutral-400 hover:text-white"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition"
                    aria-label="Trang tiếp theo"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {paginatedCars.length === 0 && (
              <div className="text-center py-20 bg-neutral-950 rounded-xl border border-neutral-900">
                <Info className="h-10 w-10 text-neutral-600 mx-auto mb-3" />
                <h4 className="text-sm font-bold text-neutral-300">Không tìm thấy mẫu cấu hình Mercedes khớp với bộ lọc.</h4>
                <p className="text-xs text-neutral-500 mt-1">Xin vui lòng thử nhập từ khóa ngắn gọn hoặc đặt lại bộ lọc phân khúc.</p>
                <button 
                  onClick={() => { setSelectedSeries("Tất cả"); setSelectedFuel("Tất cả"); setSearchQuery(""); resetPagination(); }}
                  className="mt-4 bg-white text-neutral-950 font-bold transition px-4 py-2 rounded-lg text-xs"
                >
                  Xóa bộ lọc tìm kiếm
                </button>
              </div>
            )}

          </div>
        )}

        {/* VIEW 2: HEAD-TO-HEAD COMPETITORS */}
        {activeTab === "comparison" && (
          <div className="animate-fade-in">
            <ComparisonTab carsList={cars} />
          </div>
        )}

        {/* VIEW 3: N8N AUTOMATION INFO SHEET */}
        {activeTab === "n8n_info" && (
          <div className="space-y-6 animate-fade-in" id="n8n-info-view-block">
            <N8NConsole onTriggerSim={async () => {}} />
          </div>
        )}

        {/* VIEW 4: ONLINE BOOKING / CART & CHECKOUT PAGE */}
        {activeTab === "cart" && (
          <div className="space-y-6 animate-fade-in" id="cart-view-container">
            <div className="border-b border-neutral-900 pb-4 mb-6">
              <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">Hồ sơ giao dịch số hóa</span>
              <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Quy Trình Đặt Cọc Xe Trực Tuyến (Online Booking Roll)</h2>
              <p className="text-xs text-neutral-400 mt-1">Thực hiện ký quỹ cọc mua xe trực tuyến an toàn. Luồng tự động hóa n8n sẽ giữ vị trí sản xuất và xuất bản báo giá chính hãng.</p>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-16 bg-neutral-950 rounded-xl border border-neutral-900 space-y-4">
                <ShoppingCart className="h-10 w-10 text-neutral-600 mx-auto" />
                <div>
                  <h4 className="text-sm font-bold text-neutral-300">Giỏ hàng đặt cọc đang trống.</h4>
                  <p className="text-xs text-neutral-500 mt-1">Vui lòng ghé thăm danh mục showroom xe Mercedes để chọn một thiết kế ưng ý rồi quay trở lại.</p>
                </div>
                <button
                  onClick={() => setActiveTab("showroom")}
                  className="bg-white text-neutral-950 hover:bg-neutral-200 transition text-xs font-bold px-4 py-2 rounded-lg"
                >
                  Đi đến danh mục xe
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Left Columns - Stepper & Form */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Visual Step indicators */}
                  <div className="flex justify-between items-center bg-neutral-950 p-4 rounded-xl border border-neutral-900 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`h-6 w-6 rounded-full flex items-center justify-center font-bold ${checkoutStep >= 1 ? "bg-white text-black" : "bg-neutral-800 text-neutral-500"}`}>1</span>
                      <span className={checkoutStep === 1 ? "text-white font-bold" : "text-neutral-500"}>Xem giỏ hàng</span>
                    </div>
                    <div className="h-[1px] bg-neutral-900 flex-1 mx-4" />
                    <div className="flex items-center gap-2">
                      <span className={`h-6 w-6 rounded-full flex items-center justify-center font-bold ${checkoutStep >= 2 ? "bg-white text-black" : "bg-neutral-800 text-neutral-500"}`}>2</span>
                      <span className={checkoutStep === 2 ? "text-white font-bold" : "text-neutral-500"}>Đại lý &amp; Khách hàng</span>
                    </div>
                    <div className="h-[1px] bg-neutral-900 flex-1 mx-4" />
                    <div className="flex items-center gap-2">
                      <span className={`h-6 w-6 rounded-full flex items-center justify-center font-bold ${checkoutStep >= 3 ? "bg-white text-black" : "bg-neutral-800 text-neutral-500"}`}>3</span>
                      <span className={checkoutStep === 3 ? "text-white font-bold" : "text-neutral-500"}>Nhận Ưu đã n8n</span>
                    </div>
                  </div>

                  {/* Step 1 Content Panels */}
                  {checkoutStep === 1 && (
                    <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-900 space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2">Danh sách dòng xe chọn đặt cọc</h3>
                      
                      <div className="divide-y divide-neutral-900">
                        {cart.map((item, idx) => (
                          <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 gap-4">
                            <div className="flex items-center gap-4">
                              <img 
                                src={item.car.image} 
                                alt={item.car.name} 
                                className="w-20 aspect-video object-cover rounded border border-neutral-800 bg-neutral-900"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h4 className="font-bold text-white text-xs sm:text-sm">{item.car.name}</h4>
                                <div className="flex flex-wrap gap-1.5 mt-1 text-[10px]">
                                  <span className="bg-neutral-900 px-1.5 py-0.5 rounded text-neutral-400">Ngoại thất: {item.exteriorColor}</span>
                                  <span className="bg-neutral-900 px-1.5 py-0.5 rounded text-neutral-400">Nội thất: {item.interiorColor}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 border-neutral-900 pt-2 sm:pt-0">
                              <div className="text-left sm:text-right">
                                <span className="text-[10px] text-neutral-500 block">Danh mục cọc xe:</span>
                                <span className="text-xs font-bold text-white font-sans">{item.car.bookingFee.toLocaleString("vi-VN")} đ</span>
                                <span className="text-[9px] text-neutral-500 block mt-0.5">Giá trị định ròng: {item.car.price.toLocaleString("vi-VN")} đ</span>
                              </div>

                              <button
                                onClick={() => handleRemoveFromCart(idx)}
                                className="p-2 bg-neutral-900 text-neutral-500 hover:text-red-400 hover:bg-neutral-800 rounded transition"
                                aria-label="Xóa dòng xe này"
                              >
                                <Trash2 className="h-4.5 w-4.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-neutral-900 pt-4 flex justify-end">
                        <button
                          onClick={() => setCheckoutStep(2)}
                          className="bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 transition"
                          id="btn-step1-next"
                        >
                          Điền Thông Tin Đại Lý
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2 Content Panels */}
                  {checkoutStep === 2 && (
                    <form onSubmit={executeOnlinePayment} className="bg-neutral-950 p-6 rounded-xl border border-neutral-900 space-y-4">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-neutral-900 pb-2">Thông tin chủ quản đặt xe &amp; Bàn giao</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        
                        <div>
                          <label className="text-neutral-400 block mb-1.5 font-semibold">Họ và tên khách hàng VIP:</label>
                          <input
                            type="text"
                            required
                            value={bookingForm.fullName}
                            onChange={(e) => setBookingForm({ ...bookingForm, fullName: e.target.value })}
                            placeholder="Ví dụ: Nguyễn Văn A"
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500"
                            id="input-fullname"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1.5 font-semibold">Email nhận hồ sơ báo giá (Hỗ trợ n8n):</label>
                          <input
                            type="email"
                            required
                            value={bookingForm.email}
                            onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                            placeholder="vd: khach_hang@gmail.com"
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500"
                            id="input-email"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1.5 font-semibold">Số điện thoại liên hệ di động:</label>
                          <input
                            type="tel"
                            required
                            value={bookingForm.phone}
                            onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                            placeholder="Số điện thoại cá nhân"
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500"
                            id="input-phone"
                          />
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1.5 font-semibold">Chọn Showroom ủy quyền nhận xe:</label>
                          <select
                            value={bookingForm.showroom}
                            onChange={(e) => setBookingForm({ ...bookingForm, showroom: e.target.value })}
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 focus:outline-none focus:border-indigo-500 text-white"
                          >
                            {showrooms.map((room, idx) => (
                              <option key={idx} value={room}>{room}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1.5 font-semibold">Phương thức giao hàng dự kiến:</label>
                          <div className="grid grid-cols-2 gap-2 mt-1">
                            <button
                              type="button"
                              onClick={() => setBookingForm({ ...bookingForm, deliveryType: "showroom" })}
                              className={`py-2 px-3 border rounded-lg flex items-center justify-center gap-1.5 transition ${
                                bookingForm.deliveryType === "showroom" 
                                  ? "bg-white text-neutral-950 border-white font-bold" 
                                  : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700"
                              }`}
                            >
                              Nhận tại Showroom
                            </button>
                            <button
                              type="button"
                              onClick={() => setBookingForm({ ...bookingForm, deliveryType: "home" })}
                              className={`py-2 px-3 border rounded-lg flex items-center justify-center gap-1.5 transition ${
                                bookingForm.deliveryType === "home" 
                                  ? "bg-white text-neutral-950 border-white font-bold" 
                                  : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700"
                              }`}
                            >
                              <Truck className="h-4 w-4" />
                              Giao tại Nhà (VIP)
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="text-neutral-400 block mb-1.5 font-semibold">Hình thức thanh toán cọc thương lượng:</label>
                          <select
                            value={bookingForm.paymentMethod}
                            onChange={(e) => setBookingForm({ ...bookingForm, paymentMethod: e.target.value as any })}
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2 focus:outline-none focus:border-indigo-500 text-white"
                          >
                            <option value="bank_transfer">Chuyển khoản liên ngân hàng 24/7</option>
                            <option value="credit_card">Thanh toán Thẻ Visa / Mastercard quốc tế</option>
                            <option value="installment">Vay trả góp ngân hàng đối tác (Hệ thống duyệt nhanh)</option>
                          </select>
                        </div>

                      </div>

                      <div className="border-t border-neutral-900 pt-4 flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep(1)}
                          className="text-xs text-neutral-400 hover:text-white"
                        >
                          Trở lại xem giỏ hàng
                        </button>

                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-500 text-xs text-white font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 transition shadow-[0_4px_15px_rgba(99,102,241,0.25)]"
                          id="submit-payment"
                        >
                          Xác nhận Đặt cọc Xe &amp; Giao Dịch
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Step 3 Content Panels */}
                  {checkoutStep === 3 && (
                    <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-900 space-y-6" id="completed-flow-panel">
                      <div className="text-center space-y-2">
                        <div className="h-12 w-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
                          <CheckCircle className="h-6 w-6 stroke-[2.25]" />
                        </div>
                        <h3 className="text-lg font-bold text-white uppercase tracking-wider">Đã gửi yêu cầu thanh lý cọc online!</h3>
                        <p className="text-xs text-neutral-400 max-w-md mx-auto">
                          Dưới đây là tiến trình xử lý tự động của hệ thống. Bạn có thể theo dõi cách gói hồ sơ được thiết lập tự động gửi về địa chỉ hòm thư của bạn.
                        </p>
                      </div>

                      {/* Display live console linked directly to state triggers */}
                      {n8nResult && (
                        <div className="border border-neutral-800 rounded-xl overflow-hidden bg-black text-xs font-mono p-4 space-y-3">
                          <div className="flex justify-between text-neutral-500 border-b border-neutral-900 pb-2">
                            <span>MÃ GIAO DỊCH CHÍNH HÃNG:</span>
                            <span className="text-indigo-400 font-bold">{n8nResult.workflowId}</span>
                          </div>
                          
                          <div className="space-y-2.5">
                            {n8nResult.executedNodes.map((step: any, sIdx: number) => (
                              <div key={sIdx} className="flex gap-2 items-start text-left">
                                <span className="text-emerald-400 font-bold">✔</span>
                                <div>
                                  <span className="font-bold text-neutral-300">[{step.label}]:</span>
                                  <span className="text-neutral-400 block mt-0.5 leading-relaxed">{step.message}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="border-t border-neutral-900 pt-4 flex gap-3 justify-center">
                        <button
                          onClick={() => {
                            setCart([]);
                            setCheckoutStep(1);
                            setActiveTab("showroom");
                            resetPagination();
                          }}
                          className="bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-bold py-2.5 px-4 rounded-lg transition"
                        >
                          Quay lại Showroom dòng xe
                        </button>
                      </div>
                    </div>
                  )}

                </div>

                {/* Right Column - Booking Summary Card */}
                <div className="bg-neutral-950 p-6 rounded-xl border border-neutral-900 space-y-4">
                  <h3 className="text-xs uppercase font-bold text-neutral-400 tracking-wider">Tóm tắt giá trị ký quỹ</h3>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-neutral-950 pb-2">
                      <span className="text-neutral-500">Mẫu xe chọn đặt cọc:</span>
                      <span className="text-neutral-300 font-bold text-right truncate max-w-[150px]">{cart[0]?.car.name.split("(")[0]}</span>
                    </div>
                    <div className="flex justify-between border-b border-neutral-950 pb-2">
                      <span className="text-neutral-500">Quy cách Động cơ:</span>
                      <span className="text-neutral-300">{cart[0]?.car.engine}</span>
                    </div>
                    <div className="flex justify-between border-b border-neutral-950 pb-2">
                      <span className="text-neutral-500">Số lượng:</span>
                      <span className="text-neutral-300 font-bold">1 xe</span>
                    </div>
                    <div className="flex justify-between border-b border-neutral-950 pb-2 font-sans font-semibold">
                      <span className="text-neutral-500">Tổng giá trị xe bán lẻ:</span>
                      <span className="text-neutral-300">{cartTotalVehiclePrice.toLocaleString("vi-VN")} VND</span>
                    </div>
                    
                    <div className="bg-neutral-900 p-3.5 border border-neutral-800 rounded-lg text-xs space-y-1 mt-4">
                      <span className="text-[10px] text-neutral-500 block uppercase font-bold tracking-wider">Số tiền đặt cọc giữ xe online:</span>
                      <div className="text-xl font-bold text-indigo-400 font-sans">
                        {cartTotalBookingFee.toLocaleString("vi-VN")} VND
                      </div>
                      <span className="text-[9px] text-neutral-500 block mt-1 leading-relaxed">
                        *Hợp lệ giữ xe 10 ngày đầu tiên và có thể nhận lại nộp hoàn trả 100% không chịu bất kì lệ phí phạt.
                      </span>
                    </div>
                  </div>

                  <div className="bg-neutral-900/40 p-3 border border-neutral-850 rounded-lg text-[10px] text-neutral-500 leading-relaxed space-y-1.5">
                    <div className="flex gap-2 items-start">
                      <ShieldCheck className="h-4.5 w-4.5 text-indigo-500 flex-shrink-0" />
                      <span>Mercedes-Benz bảo mật thông tin mã hóa SSL 256B và các giao thức của ngân hàng chuyển khoản cọc.</span>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </main>

      {/* 3. Global AI Chatbot floating client and specifications model slide-over */}
      <Chatbot onSelectCar={handleSelectCarFromId} />

      <CarDetailsModal 
        car={selectedCar} 
        onClose={() => setSelectedCar(null)} 
        onAddToCart={handleAddToCart}
        onDirectDeposit={handleDirectDeposit}
      />

      {/* 4. Footer Brand copyright */}
      <footer className="border-t border-neutral-950 bg-black mt-16 py-8" id="app-footer-brand">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-3">
          <p className="text-xs text-neutral-600 font-mono">
            © 2026 Mercedes-Benz Việt Nam. Đã đăng ký bản quyền. Phát hành trực tuyến bởi hệ thống Mercedes-Benz Việt Nam.
          </p>
          <div className="flex gap-4 justify-center text-[11px] text-neutral-500 font-medium font-sans">
            <button onClick={() => { setActiveTab("showroom"); resetPagination(); }} className="hover:text-neutral-300">Chính sách bảo mật &amp; Hoàn cọc</button>
            <span>•</span>
            <button onClick={() => setActiveTab("comparison")} className="hover:text-neutral-300">Bảng giá xe đối thủ</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
