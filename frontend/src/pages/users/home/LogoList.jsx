const LogoList = () => {
  const logoList = [
    "../../src/assets/merk/daikin.png",
    "../../src/assets/merk/gree.png",
    "../../src/assets/merk/lg.png",
    "../../src/assets/merk/midea.png",
    "../../src/assets/merk/panasonic.png",
    "../../src/assets/merk/sharp.png",
  ];

  return (
    <section className="pt-14 pb-5 bg-bgPrimary">
      <div className="mx-4">
        <div className=" max-w-7xl flex justify-center mx-auto items-center">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
            {logoList.map((logo, index) => (
              <div
                key={index}
                className="flex justify-center grayscale hover:grayscale-0 transition"
              >
                <img
                  src={logo}
                  alt={`Logo ${index + 1}`}
                  className="h-12 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoList;
