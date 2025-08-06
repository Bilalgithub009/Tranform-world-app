import Button from "daisyui/components/button";

function Cards() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 px-6">
        {/* Card 1 */}
        <div className="relative rounded-3xl overflow-hidden shadow-lg">
          <img
            className="w-full h-[300px] object-cover"
            src="https://transworld-home.com/wp-content/uploads/2024/06/3month.jpg"
            alt="Promotion 1"
          />
          <div className="absolute inset-0  bg-opacity-40 flex justify-center items-center text-white text-center p-4">
            <h2 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold leading-snug max-w-[90%] mx-auto">
              Pay 3 Months <br />
              in Advance & Enjoy Blazing Fast Speed!
            </h2>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-3xl overflow-hidden shadow-lg">
          <img
            className="w-full h-[300px] object-cover"
            src="https://transworld-home.com/wp-content/uploads/2024/06/refer.jpg"
            alt="Promotion 2"
          />
          <div className="absolute inset-0  bg-opacity-40 flex justify-center items-center text-white text-center p-4">
            <h2 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold leading-snug max-w-[90%] mx-auto">
              Refer Your Friends <br />
              & Get Free Internet!
            </h2>
          </div>
        </div>
      </div>

      {/* Full-width banner */}
      <div className="mt-8">
        <img
          className="w-full"
          src="https://transworld-home.com/wp-content/uploads/2025/07/Main-Banner-Size-500-dpi-scaled.jpg.webp"
          alt="Main Banner"
        />
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 px-6">
        {/* Card 1 */}
        <div className="relative rounded-3xl overflow-hidden shadow-lg">
          <img
            className="w-full h-[300px] object-cover"
            src="https://transworld-home.com/wp-content/uploads/2024/06/unmatched.jpg"
            alt="Promotion 1"
          />
          <div className="absolute inset-0  bg-opacity-40 flex justify-center items-center text-white text-center p-4">
            <h2 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold leading-snug max-w-[90%] mx-auto">
              UNMATCHED VOICE SERVICES
              <br />
               <h3 className="font-bold">To activate call</h3>  
                <br />
            </h2>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-3xl overflow-hidden shadow-lg">
          <img
            className="w-full h-[300px] object-cover"
            src="https://transworld-home.com/wp-content/uploads/2024/06/app.jpg"
            alt="Promotion 2"
          />
          <div className="absolute inset-0  bg-opacity-40 flex justify-center items-center text-white text-center p-4">
            <h2 className="text-xl sm:text-lg md:text-2xl lg:text-3xl font-bold leading-snug max-w-[90%] mx-auto">
              Ab TV Movies our internet <br />
              Sab Aik Sath
            </h2>
          </div>
        </div>
      </div>

      {/* fullwidth banner 2  */}

      <div className="relative w-full h-[200px] sm:h-[250px] md:h-[250px] lg:h-[350px] mt-8 rounded-lg overflow-hidden">
  <img
    src="https://transworld-home.com/wp-content/themes/transworld-home/images/we-transfer-website-2-2.jpg"
    alt="Main Banner"
    className="w-full h-full object-cover"
  />

  {/* Overlay Text */}
  <div className="absolute inset-0  bg-opacity-50 flex flex-col justify-center items-center text-white text-center px-2">
    <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-8">
      Experience Seamless Connectivity
    </h2>
    <p className="text-sm sm:text-lg max-w-xl">
      Join Pakistan’s most reliable fiber internet service and stay connected with blazing fast speeds.
    </p>
    <button className="bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600 transition mt-4">Subscribe Now</button>
  </div>
</div>
    {/* inputs filed */}
   <div>
    <h1 className="text-center text-3xl font-bold text-blue-500 mt-8">Follow & Connect with Us</h1>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 px-4 mt-6">
  <a
    href="#"
    className="bg-white text-black font-medium border border-gray-300 rounded-lg py-2 px-6 hover:bg-gray-100 transition duration-200 shadow-sm text-center"
  >
    Follow us on Facebook
  </a>

  <a
    href="#"
    className="bg-white text-black font-medium border border-gray-300 rounded-lg py-2 px-6 hover:bg-gray-100 transition duration-200 shadow-sm text-center"
  >
    Follow us on Instagram
  </a>

  <a
    href="#"
    className="bg-white text-black font-medium border border-gray-300 rounded-lg py-2 px-6 hover:bg-gray-100 transition duration-200 shadow-sm text-center"
  >
    Follow us on X
  </a>

  <a
    href="https://www.linkedin.com/in/bilal-ahmed-a793632b4/"
    className="bg-white text-black font-medium border border-gray-300 rounded-lg py-2 px-6 hover:bg-gray-100 transition duration-200 shadow-sm text-center"
    target="_blank"
    rel="noopener noreferrer"
  >
    Follow us on LinkedIn
  </a>

  <a
    href="https://github.com/Bilalgithub009"
    className="bg-white text-black font-medium border border-gray-300 rounded-lg py-2 px-6 hover:bg-gray-100 transition duration-200 shadow-sm text-center"
    target="_blank"
    rel="noopener noreferrer"
  >
    Follow us on GitHub
  </a>

  <a
    href="mailto:m.bilaljaliyawala@gmail.com"
    className="bg-white text-black font-medium border border-gray-300 rounded-lg py-2 px-6 hover:bg-gray-100 transition duration-200 shadow-sm text-center"
  >
    Email Us
  </a>
</div>


   </div>

   {/* banner 3 */}
   <div className="mt-14 md:h-[250px] lg:h-[350px] ">
    <img src="https://transworld-home.com/wp-content/uploads/2024/12/website-banner-copywebsite_2-banner.jpg.webp" alt="" />
  </div>



    <div className="flex flex-col md:flex-row justify-between items-center bg-[hsl(193,77%,43%)] px-6 py-12 gap-10">
  {/* Left Text Section */}
  <div className="md:w-1/2">
    <h1 className="font-bold text-3xl md:text-4xl text-white">
      MY TRANSWORLD APP
    </h1>
    <p className="mt-6 text-white text-base md:text-lg">
      Manage your services, subscription & bills through My Transworld App. <br />
      Enjoy the SELF-CARE SPACE!
    </p>

    <div className="mt-6 flex flex-col sm:flex-row gap-4">
      <button className="bg-black text-white font-semibold py-2 px-6 rounded-lg hover:bg-gray-800 transition duration-300">
        GET IT ON Google Play
      </button>
      <button className="bg-black text-white font-semibold py-2 px-6 rounded-lg hover:bg-gray-800 transition duration-300">
        GET IT ON App Store
      </button>
    </div>
  </div>

  {/* Right Image Section */}
  <div className="md:w-1/2">
    <img
      alt="TW App"
      src="https://transworld-home.com/wp-content/uploads/2025/08/tw_app_screen.png.webp"
      className="w-full max-w-md mx-auto"
    />
  </div>
</div>

     



    </>
  );
}

export default Cards;
