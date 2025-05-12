"use client";

import React from "react";
import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";
import { useMediaQuery } from "@/hooks/use-media-query";

function Navbar() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return isDesktop ? <DesktopNavbar /> : <MobileNavbar />;
}

export default Navbar;
