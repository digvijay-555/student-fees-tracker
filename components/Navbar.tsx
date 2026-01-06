"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [cid, setCid] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/profile/cid")
      .then((res) => res.json())
      .then((data) => setCid(data.cid))
      .catch(() => {});
  }, []);

  const imageUrl = cid
    ? `https://ipfs.io/ipfs/${cid}`
    : null;

  return (
    <nav
      className="w-full h-14 px-6 flex items-center justify-between
                 bg-[var(--background)]
                 text-[var(--foreground)]
                 border-b border-[var(--border)]"
    >
      {/* Left: App Name */}
      <Link
        href="/dashboard"
        className="text-lg font-semibold hover:opacity-80"
      >
        Student Fees Tracker
      </Link>

      {/* Right */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        <Link
          href="/dashboard"
          className="px-3 py-1 rounded hover:bg-white/10"
        >
          Dashboard
        </Link>

        <Link
          href="/dashboard/students"
          className="px-3 py-1 rounded hover:bg-white/10"
        >
          Students
        </Link>

        <Link
          href="/dashboard/fees"
          className="px-3 py-1 rounded hover:bg-white/10"
        >
          Fees
        </Link>

        <Link
          href="/recurring-fees"
          className="px-3 py-1 rounded hover:bg-white/10"
        >
          Recurring Fees
        </Link>

        {/* Profile Avatar */}
        <Link href="/dashboard/profile">
          <div className="h-8 w-8 rounded-full overflow-hidden border border-white/20 hover:opacity-80">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Profile"
                className="object-cover h-full w-full"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-xs text-gray-400">
                👤
              </div>
            )}
          </div>
        </Link>
      </div>
    </nav>
  );
}
