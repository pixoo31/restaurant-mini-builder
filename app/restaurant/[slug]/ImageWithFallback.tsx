"use client";
 
import { ImageIcon } from "lucide-react";
 
export function LogoImage({ src, alt, initials }: { src: string; alt: string; initials: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />
  );
}
 
export function MenuItemImage({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover"
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
        (e.target as HTMLImageElement).parentElement!.classList.add(
          "flex",
          "items-center",
          "justify-center"
        );
      }}
    />
  );
}
 