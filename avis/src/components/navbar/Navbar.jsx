import React from "react";

function Navbar() {
  return (
    <>
      {/* main container  */}
      <div className="flex justify-between items-center px-26 py-5">
        {/* logo */}
        <div className="text-3xl font-bold  text-red-600">
            <a href="#">AVIS</a></div>
        <ul className="flex gap-10 font-medium text-sm">
          <li className="hover:text-red-900 cursor-pointer">Book</li>
          <li className="hover:text-red-900  cursor-pointer">Manage booking</li>
          <li className="hover:text-red-900  cursor-pointer">Business Rentals</li>
          <li className="hover:text-red-900  cursor-pointer">Avis Preferred</li>
          <li className="hover:text-red-900  cursor-pointer">Deals</li>
        </ul>
        {/* signin  */}
        <div className="flex gap-6 font-medium">
            <p className="hover:text-red-900 cursor-pointer">EN</p>
            <p className="hover:text-red-900 cursor-pointer">Sign in or join</p>
        </div>
      </div>
    </>
  );
}

export default Navbar;
