import { useEffect, useState } from "react";

function HeroSection() {

    const headings = [
        "PAKISTAN FASTEST AND MOST RELIABLE INTERNET",
        "PAY THREE MONTHS ADVANCE AND UPGRADE YOUR SPEED",
        "EXPERIENCE THE FREEDOM #100MBS FOR ALL",
        "FREE TRANSWORLD TO TRANSWORLD CALLS",
        "THANK YOU FOR CHOOSING TRANSFORM"
    ];

    const data = [
        {
            title: "30Mbps",
            price: 2999,
            description: "pay for 30mbps & enjoy",
            ending: "on volume upto 150GB"
        },
        {
            title: "50Mbps",
            price: 3200,
            description: "pay for 30mbps & enjoy",
            ending: "on volume upto 250GB"
        },
        {
            title: "75Mbps",
            price: 3500,
            description: "pay for 30mbps & enjoy",
            ending: "unlimited download"
        },
        {
            title: "100Mbps",
            price: 4100,
            description: "pay for 30mbps & enjoy",
            ending: "unlimited download"
        },
    ];

    const [index, setIndex] = useState(0);
    const [slide, setSlide] = useState(true); // for animation toggle

    useEffect(() => {
        const interval = setInterval(() => {
            setSlide(false); // start slide out

            setTimeout(() => {
                setIndex((prevIndex) => (prevIndex + 1) % headings.length);
                setSlide(true); // slide in new text
            }, 500); // must match leave animation
        }, 3000);

        return () => clearInterval(interval);
    }, []);
    return (
        <>

            <section className="bg-[#057CBE] text-white py-12 overflow-hidden">
                <div className="container mx-auto flex flex-col items-center px-4 text-center">
                    {/* Animated Heading */}
                    <div
                        className={`text-2xl md:text-4xl font-bold transition-all duration-500 ${slide ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
                            }`}
                    >
                        {headings[index]}
                    </div>

                    {/* Subheading */}
                    <h2 className="text-lg md:text-3xl font-semibold mt-6">
                        Choose a Monthly Package That Suits You
                    </h2>

                    {/* Carousel */}
                    <div className="w-full mt-10 px-8">
                        {/* Wrapper: flex on mobile, grid on md+ */}
                        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 overflow-x-auto md:overflow-visible pb-18 scroll-smooth hide-scrollbar">
                            {data.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="min-w-[85%] sm:min-w-[300px] md:min-w-0 bg-white text-black rounded-xl shadow-xl p-6 text-center transition-transform hover:scale-105 duration-300"
                                >
                                    <h3 className="text-2xl font-bold text-blue-600 mb-6">
                                        {item.title}
                                    </h3>
                                    <p className="text-lg font-semibold text-gray-800 mb-1">
                                        Rs {item.price}
                                    </p>
                                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                                    <p className="text-sm text-green-600 font-medium">{item.ending}</p>
                                </div>
                            ))}
                        </div>
                    </div>


                </div>
            </section>



      <div className="relative w-full h-[300px] md:h-[500px] overflow-hidden">
  {/* Background image with blur and scrollable effect */}
  <div
    className="absolute inset-0 bg-cover bg-center blur-sm scale-110"
    style={{
      backgroundImage: `url('https://img.freepik.com/premium-photo/network-city-conceptsmart-city-with-wireless-network-connection-technology-concept_524876-2452.jpg')`,
      backgroundAttachment: 'fixed',
    }}
  />

  {/* Overlay Content */}
  <div className="absolute inset-1  bg-opacity-20 flex flex-col justify-center items-center text-white text-center px-6">
    <h1 className="text-4xl md:text-6xl font-bold mb-4">Coverage Areas</h1>
    <p className="text-base md:text-2xl font-semibold max-w-2xl">
      Where Connectivity Knows No Bounds
    </p>
  </div>
</div>




        </>

    )
}

export default HeroSection;