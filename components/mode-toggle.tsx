"use client";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { RiSunLine, RiMoonLine } from "@remixicon/react";
import { useEffect, useState } from "react";

export default function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const handleModeToggle = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;
  return (
    <Button size={"icon"} variant={"outline"} onClick={handleModeToggle}>
      {theme === "light" ? <RiSunLine /> : <RiMoonLine />}
    </Button>
  );
}
