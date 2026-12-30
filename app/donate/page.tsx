export default function Donate() {
  return (
    <main className="site-page">
      <div
        className="relative bg-cover bg-center h-96 flex items-center justify-center"
        style={{
          backgroundImage: "url('/donation-banner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50"></div>
        <div className="relative text-center z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            奉獻
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-5xl">
        <div className="bg-white rounded-3xl shadow-2xl border border-amber-100 p-8">
          <h2 className="text-xl font-serif font-semibold text-[#163632] mb-6">
            雅博堂聯絡及戶口資料
          </h2>
          <div className="space-y-3 text-base md:text-lg font-serif text-gray-700 leading-relaxed">
            <p>
              <span className="font-semibold">地址：</span>
              大嶼山東涌馬灣新村28號一樓
            </p>
            <p>
              <span className="font-semibold">電話/WhatsApp：</span>
              46120100
            </p>
            <p>
              <span className="font-semibold">戶口：</span>
              恆生 203-631858-883
            </p>
            <p>
              <span className="font-semibold">戶名：</span>
              中國基督教播道會雅博堂有限公司 或 Evangelical Free Church of
              China- Breezy Church Limited
            </p>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-3xl shadow-2xl p-10 text-gray-800 border border-amber-100">
          <h2 className="text-2xl font-serif font-semibold text-amber-800 mb-6">
            奉獻須知
          </h2>
          <p className="mb-8 text-base md:text-lg font-serif leading-relaxed">
            感謝您以奉獻支持教會事工！請將「支票」、「銀行收據」、「轉數記錄」、「轉數快
            FPS」、櫃員機或網上銀行「交易詳情」，連同個人資料（姓名、身份證中間六個號碼及聯絡電話）及註明堂點，郵寄或電郵至
            <a
              href="mailto:account@breezychurch.org"
              className="text-amber-600 hover:text-amber-700 hover:underline font-medium transition-colors duration-200"
            >
              account@breezychurch.org
            </a>
            (支票不適用於電郵)；以作記錄。如未能提供以上資料，將無法發出有效奉獻收據。若無特別註明奉獻用途（例如：常費、慈惠、宣教等），全數將撥作「建堂基金」。
          </p>
          <div className="text-base md:text-lg font-serif leading-relaxed">
            <p className="font-semibold mb-4 text-amber-800">備註：</p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                在奉獻轉賬日起計 7
                天內，若未收到奉獻者的個人資料及奉獻用途，教會將以無名氏身份把奉獻金額撥作「建堂基金」。
              </li>
              <li>
                在奉獻轉賬日起計 7 天內，若未收到轉賬副本，恕未能安排奉獻收據。
              </li>
              <li>教會於每年 4 月底發出該年度奉獻收據。</li>
              <li>
                教會不會代弟兄姊妹轉交奉獻或奉獻收據予其他機構或特別指定之肢體。
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
