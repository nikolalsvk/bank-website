import React from "react";
import Menu from "../Menu";
import "./SideBar.css";

function SideBar() {
  return (
    <div className="side-bar">
      <img className="bank-logo" src="img/logo@2x.svg" />
      <Menu />
    </div>
  );
}

export default SideBar;
