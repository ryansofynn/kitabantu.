const PricingCards = () => {
  return (
    <section className="pt-32 pb-24 bg-slate-200">
      <div className="mx-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-dark mb-16">
            <h2 className="text-4xl font-bold mb-2">Promo Paket</h2>
            <p className="text-sm mb-12">*Penuhi semua kebutuhan anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <div className="bg-bgPrimary text-dark rounded-xl shadow-md p-5 hover:bg-blue-700 hover:text-white transition-colors duration-300 flex flex-col">
              <h3 className="text-xl font-semibold text-center">Cuci AC</h3>
              <p className="text-xs mb-4 text-center">1 set unit</p>
              <p className="text-2xl font-bold mb-6 text-center">Rp 167.000</p>
              <ul className="space-y-2 flex-1 text-sm">
                <li>✔ Cek sensor remote</li>
                <li>✔ Cek suhu inlet & outlet</li>
                <li>✔ Cleaning filter indoor</li>
                <li>✔ Cleaning Evaporator</li>
                <li>✔ Cleaning fan blower</li>
                <li>✔ Cek tekanan refrigerant</li>
                <li>✔ Cek kondensor</li>
              </ul>
              <p className="mt-5 text-xs text-center">*Garansi 14 hari</p>
              <button className="mt-4 w-full bg-gray-800 hover:bg-gray-700 text-white font-[700] py-2 rounded-lg text-sm">
                Pesan Sekarang
              </button>
            </div>
            <div className="bg-bgPrimary text-dark rounded-xl shadow-md p-5 hover:bg-blue-700 hover:text-white transition-colors duration-300 flex flex-col">
              <h3 className="text-xl font-semibold text-center">Cuci AC</h3>
              <p className="text-xs mb-4 text-center">1 set unit</p>
              <p className="text-2xl font-bold mb-6 text-center">Rp 167.000</p>
              <ul className="space-y-2 flex-1 text-sm">
                <li>✔ Cek sensor remote</li>
                <li>✔ Cek suhu inlet & outlet</li>
                <li>✔ Cleaning filter indoor</li>
                <li>✔ Cleaning Evaporator</li>
                <li>✔ Cleaning fan blower</li>
                <li>✔ Cek tekanan refrigerant</li>
                <li>✔ Cek kondensor</li>
              </ul>
              <p className="mt-5 text-xs text-center">*Garansi 14 hari</p>
              <button className="mt-4 w-full bg-gray-800 hover:bg-gray-700 text-white font-[700] py-2 rounded-lg text-sm">
                Pesan Sekarang
              </button>
            </div>
            <div className="bg-bgPrimary text-dark rounded-xl shadow-md p-5 hover:bg-blue-700 hover:text-white transition-colors duration-300 flex flex-col">
              <h3 className="text-xl font-semibold text-center">Cuci AC</h3>
              <p className="text-xs mb-4 text-center">1 set unit</p>
              <p className="text-2xl font-bold mb-6 text-center">Rp 167.000</p>
              <ul className="space-y-2 flex-1 text-sm">
                <li>✔ Cek sensor remote</li>
                <li>✔ Cek suhu inlet & outlet</li>
                <li>✔ Cleaning filter indoor</li>
                <li>✔ Cleaning Evaporator</li>
                <li>✔ Cleaning fan blower</li>
                <li>✔ Cek tekanan refrigerant</li>
                <li>✔ Cek kondensor</li>
              </ul>
              <p className="mt-5 text-xs text-center">*Garansi 14 hari</p>
              <button className="mt-4 w-full bg-gray-800 hover:bg-gray-700 text-white font-[700] py-2 rounded-lg text-sm">
                Pesan Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCards;
