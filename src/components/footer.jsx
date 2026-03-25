import React from "react";

const Footer = () => {
  return (
    <div className="  bg-[#F5F6F7] flex flex-col items-center gap-10 p-10">
      <img className="w-14 h-14" src="images/logo.svg" alt="logo" />
      <nav>
        <ul className="flex flex-col gap-5 items-center">
          <li>
            <a href="">FAQs</a>
          </li>
          <li>
            <a href="">Contact Us</a>
          </li>
          <li>
            <a href="">Privacy Policy</a>
          </li>
          <li>
            <a href="">Press Kit</a>
          </li>
          <li>
            <a href="">Install Guide</a>
          </li>
        </ul>
      </nav>
      <div className="flex gap-10">
        <img src="images/icon-facebook.svg" alt="" />
        <img src="images/icon-twitter.svg" alt="" />
        <img src="images/icon-instagram.svg" alt="" />
      </div>
    </div>
  );
};

export default Footer;
