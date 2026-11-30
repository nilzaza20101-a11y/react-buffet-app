import { useState } from "react";
import Swal from "sweetalert2";
import Buffet from "./assets/pung.png";
import { GiSodaCan } from "react-icons/gi";
import { FaFire, FaUsers, FaTicketAlt, FaCalculator } from "react-icons/fa";

export default function App() {
  const [adults, setAdults] = useState("");
  const [children, setChildren] = useState("");
  const [drinkType, setDrinkType] = useState("refill"); // "refill" | "bottle"
  const [waterQty, setWaterQty] = useState("");
  const [sodaQty, setSodaQty] = useState("");
  const [discountPercent, setDiscountPercent] = useState("0");
  const [totalPrice, setTotalPrice] = useState("0.00");

  const handleCalculate = (e) => {
    e.preventDefault();

    const adultCount = Number(adults) || 0;
    const childCount = Number(children) || 0;

    if (adultCount <= 0 && childCount <= 0) {
      Swal.fire({
        icon: "warning",
        title: "แจ้งเตือน",
        text: "กรุณากรอกจำนวนผู้ใหญ่หรือจำนวนเด็กอย่างน้อย 1 คน",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#ea580c",
      });
      return;
    }

    if (adultCount < 0 || childCount < 0) {
      Swal.fire({
        icon: "warning",
        title: "แจ้งเตือน",
        text: "จำนวนคนต้องไม่ติดลบ",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#ea580c",
      });
      return;
    }

    // 1. คำนวณค่าอาหารบุฟเฟ่ต์ (ผู้ใหญ่ 299, เด็ก 89)
    const foodTotal = adultCount * 299 + childCount * 89;

    // 2. คำนวณค่าเครื่องดื่ม
    let drinkTotal = 0;
    if (drinkType === "refill") {
      drinkTotal = (adultCount + childCount) * 29;
    } else {
      const waterCount = Math.max(0, Number(waterQty) || 0);
      const sodaCount = Math.max(0, Number(sodaQty) || 0);
      drinkTotal = waterCount * 10 + sodaCount * 25;
    }

    // 3. คำนวณส่วนลด (ลดเฉพาะค่าอาหารทั้งหมด ไม่รวมเครื่องดื่ม)
    const discountAmount = foodTotal * (Number(discountPercent) / 100);
    const grandTotal = foodTotal - discountAmount + drinkTotal;

    setTotalPrice(
      grandTotal.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  };

  const handleReset = () => {
    setAdults("");
    setChildren("");
    setDrinkType("refill");
    setWaterQty("");
    setSodaQty("");
    setDiscountPercent("0");
    setTotalPrice("0.00");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100/70 via-amber-50 to-sky-100/70 py-8 px-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-orange-100 p-7 sm:p-9">
        {/* ส่วนหัวข้อ */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-red-400">
            Buffet <span className="text-amber-300">Calculator</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            🍲 คำนวณค่าอาหารบุฟเฟ่ต์ 🎉
          </p>

        <div className="mt-4 mb-6 flex flex-col items-center">
          <img
            src={Buffet}
            alt="อิ่มพุงกาง"
            className="w-60 h-50 object-contain"
          />
        </div>
        </div>

        {/* ฟอร์มคำนวณ */}
        <form onSubmit={handleCalculate} className="flex flex-col gap-4">
          {/* จำนวนผู้ใหญ่ */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              จำนวนผู้ใหญ่ (คนละ 299 บาท)
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full border border-gray-300 rounded-xl py-2.5 pl-3.5 pr-10 text-gray-800 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition"
              />
              <FaUsers className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none" />
            </div>
          </div>

          {/* จำนวนเด็ก */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              จำนวนเด็ก (คนละ 89 บาท)
            </label>
            <input
              type="number"
              min="0"
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              className="w-full border border-gray-300 rounded-xl py-2.5 px-3.5 text-gray-800 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition"
            />
          </div>

          {/* กรอบเลือกเครื่องดื่ม */}
          <fieldset className="border border-gray-300 rounded-2xl p-4 mt-1">
            <legend className="px-2 text-sm font-medium text-gray-700">
              เครื่องดื่ม
            </legend>

            <div className="flex flex-col gap-2.5">
              {/* ตัวเลือก 1: น้ำรีฟิล */}
              <label className="flex items-center gap-2.5 cursor-pointer text-sm text-gray-800">
                <input
                  type="radio"
                  name="drinkType"
                  value="refill"
                  checked={drinkType === "refill"}
                  onChange={(e) => setDrinkType(e.target.value)}
                  className="accent-orange-600 w-4 h-4 cursor-pointer"
                />
                <span>น้ำรีฟิล คนละ 29 บาท (ผู้ใหญ่และเด็ก)</span>
              </label>

              {/* ตัวเลือก 2: เครื่องดื่มแบบขวด */}
              <label className="flex items-center gap-2.5 cursor-pointer text-sm text-gray-800">
                <input
                  type="radio"
                  name="drinkType"
                  value="bottle"
                  checked={drinkType === "bottle"}
                  onChange={(e) => setDrinkType(e.target.value)}
                  className="accent-orange-600 w-4 h-4 cursor-pointer"
                />
                <span>เครื่องดื่มแบบขวด</span>
              </label>

              {/* ช่องกรอกจำนวนขวด */}
              <div className="mt-1 flex flex-col gap-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    น้ำเปล่า (ขวดละ 10 บาท)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={waterQty}
                    onChange={(e) => setWaterQty(e.target.value)}
                    disabled={drinkType === "refill"}
                    className="w-full border border-gray-300 rounded-xl py-2 px-3 text-gray-800 bg-white disabled:bg-gray-200/80 disabled:text-gray-400 disabled:cursor-not-allowed focus:outline-none focus:border-orange-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    น้ำอัดลม (ขวดละ 25 บาท)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      value={sodaQty}
                      onChange={(e) => setSodaQty(e.target.value)}
                      disabled={drinkType === "refill"}
                      className="w-full border border-gray-300 rounded-xl py-2 pl-3 pr-10 text-gray-800 bg-white disabled:bg-gray-200/80 disabled:text-gray-400 disabled:cursor-not-allowed focus:outline-none focus:border-orange-500 transition"
                    />
                    <GiSodaCan className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </fieldset>

          {/* บัตรส่วนลด */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              บัตรส่วนลด
            </label>
            <div className="flex items-center gap-2">
              <select
                value={discountPercent}
                onChange={(e) => setDiscountPercent(e.target.value)}
                className="w-full border border-gray-300 rounded-xl py-2.5 px-3 text-sm text-gray-800 bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition cursor-pointer"
              >
                <option value="0">ไม่มีส่วนลด</option>
                <option value="5">ส่วนลด 5%</option>
                <option value="10">ส่วนลด 10%</option>
                <option value="15">ส่วนลด 15%</option>
                <option value="20">ส่วนลด 20%</option>
              </select>
              <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-400 text-white flex items-center justify-center shadow-sm">
                <FaTicketAlt />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1.5">
              ลดเฉพาะค่าอาหารทั้งหมด ไม่รวมเครื่องดื่ม
            </p>
          </div>

          {/* ปุ่มคำนวณ และ รีเซ็ต */}
          <div className="grid grid-cols-2 gap-3 mt-2">
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer flex items-center justify-center gap-2"
            >
              <span>คำนวณ</span>
              <FaCalculator />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2.5 px-4 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer"
            >
              รีเซ็ต
            </button>
          </div>

          {/* แสดงยอดชำระทั้งหมด */}
          <div className="mt-2 rounded-2xl bg-gradient-to-r from-blue-400  via-pink-400 to-orange-100/80 py-4 px-4 text-center border border-slate-200/70  ">
            <p className="text-base font-medium text-gray-800">
              ยอดชำระทั้งหมด:{" "}
              <span className="text-xl font-bold text-black">
                {totalPrice}
              </span>{" "}
              บาท
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}