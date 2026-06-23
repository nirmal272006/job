"use client";

import Link from "next/link";
import { useJobs } from "@/context/JobContext";

const Navbar = () => {
  const { bookmarks } = useJobs();

  return (
    <nav className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          href="/"
          className="text-2xl font-bold text-cyan-400"
        >
          JobSphere 🚀
        </Link>

        <div className="flex items-center gap-6">

          <Link
            href="/"
            className="hover:text-cyan-400"
          >
            Home
          </Link>

          <Link
            href="/bookmarks"
            className="relative hover:text-cyan-400"
          >
            Bookmarks

            {bookmarks.length > 0 && (
              <span className="absolute -top-3 -right-4 bg-cyan-500 text-black text-xs px-2 py-1 rounded-full">
                {bookmarks.length}
              </span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;