"use client";

import React from "react";
import DesktopNavbar from "./Navbar/DesktopNavbar";
import MobileNavbar from "./Navbar/MobileNavbar";
import { useMediaQuery } from "@/hooks/use-media-query";

function NavBar() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return isDesktop ? <DesktopNavbar /> : <MobileNavbar />;
}

export default NavBar;
