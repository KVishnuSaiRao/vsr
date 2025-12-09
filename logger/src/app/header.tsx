import React from "react";
import Image from "next/image"; // Import the Next.js Image component
import logo from "./logo.svg";
import logo11 from "./logo11.svg";
import userIcon from "./user.svg"; // Correctly import the user icon

const Header: React.FC = () => {
  return (
    <header className="flex justify-between items-center  bg-linear-to-r from-red-700 to-indigo-700">
      <div className="flex ">
        <Image src={logo} alt="Company Logo" height={50} width={50} className="p-2"/> 
        <Image src={logo11} alt="Company Name" height={50} width={160}/> 
      </div>
    </header>
  );
};

export default Header;
