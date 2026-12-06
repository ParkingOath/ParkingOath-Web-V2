import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ParkingOath is live | ParkingOath",
  description:
    "Download ParkingOath to find a verified park near you, or register to hear when we reach your suburb.",
};

export default function EarlyAccessLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
