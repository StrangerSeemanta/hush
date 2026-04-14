"use client";
import React from "react";
import Image from "next/image";
import logo_for_light from "@/assets/hush_transparent_black.png";
import logo_for_dark from "@/assets/hush_transparent_white.png";
import clsx from "clsx";
import { isDarkMode } from "@/utils/detectTheme";

export interface LogoImageProps {
  logo_w?: number;
  logo_h?: number;
  dark?: boolean;
  className_logoImg?: string;
}
export interface LogoProps extends LogoImageProps {
  className?: string;
  className_label?: string;
  label?: string;
  label_size?:
    | "responsive"
    | "text-sm"
    | "text-lg"
    | "text-xl"
    | "text-2xl"
    | "text-3xl"
    | "text-4xl"
    | "text-5xl"
    | "text-6xl"
    | "text-7xl"
    | "text-8xl"
    | "text-9xl";
}
export function LogoImage({
  logo_w = 100,
  logo_h = 100,
  dark = isDarkMode(),
  className_logoImg,
}: LogoImageProps) {
  
  return (
    <>
      {dark ? (
        <Image
          src={logo_for_dark}
          alt={"Hush Logo Dark"}
          width={logo_w}
          height={logo_h}
          priority
          className={clsx(className_logoImg)}
        />
      ) : (
        <Image
          src={logo_for_light}
          alt={"Hush Logo Light"}
          width={logo_w}
          height={logo_h}
          priority
          className={clsx(className_logoImg)}
        />
      )}
    </>
  );
}

export default function Logo({
  dark = isDarkMode(),
  logo_w = 100,
  logo_h = 100,
  label = "Hush",
  label_size = "responsive",
  className,
  className_logoImg,
  className_label,
}: LogoProps) {
  return (
    <div
      className={clsx("flex justify-center items-center flex-wrap", className)}
    >
      {/* for large screens */}
      <LogoImage
        logo_w={logo_w}
        logo_h={logo_h}
        dark={dark}
        className_logoImg={clsx("hidden lg:block", className_logoImg)}
      />
      {/* for md screens */}
      <LogoImage
        logo_w={logo_w * 0.7}
        logo_h={logo_h * 0.7}
        dark={dark}
        className_logoImg={clsx("hidden md:block lg:hidden", className_logoImg)}
      />
      {/* for small screens */}
      <LogoImage
        logo_w={logo_w * 0.5}
        logo_h={logo_h * 0.5}
        dark={dark}
        className_logoImg={clsx("block md:hidden", className_logoImg)}
      />
      <div className="ml-2 lg:ml-4 flex justify-center items-start flex-col">
        <span
          className={clsx(
            `font-title font-bold uppercase tracking-wide`,
            label_size === "responsive"
              ? "text-3xl md:text-5xl lg:text-7xl"
              : label_size,
            className_label,
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
