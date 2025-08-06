
function Navbar (){
    return(
        <>
        <header className="text-gray-600 body-font sticky-top ">
  <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-2 py-4">
    
    {/* Logo */}
    <a className="flex title-font font-bold items-center text-blue-500 mb-4 md:mb-0 text-2xl">
      Transform
      <span className="ml-2 md:ml-3  leading-tight">
        <br className="md:hidden" />
        <span className="text-black">World</span>
        
              </span>
    </a>

    {/* Navigation */}
    <nav className="flex flex-col md:flex-row md:items-center items-start md:space-x-6 space-y-2 md:space-y-0 text-base text-gray-700 mb- md:mb-0">
      <a href="#" className="hover:text-blue-400 transition">Product & Services</a>
      <a href="#" className="hover:text-blue-400 transition">Offers</a>
      <a href="#" className="hover:text-blue-400 transition">Payment Options</a>
      <a href="#" className="hover:text-blue-400 transition">Support</a>
    </nav>

    {/* Buttons */}
    <div className="flex flex-col md:flex-row gap-3">
      <button className="bg-blue-500 text-white py-2 px-2 rounded hover:bg-blue-600 transition">
        Coverge
      </button>
      <button className="bg-blue-500 text-white py-2 px-2 rounded hover:bg-blue-600 transition">
        My Transform
      </button>
    </div>
  </div>
</header>

        
        </>
    )
}

export default Navbar;