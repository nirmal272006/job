"use client";

import { useJobs } from "@/context/JobContext";
import JobCard from "@/components/JobCard";
import Navbar from "@/components/Navbar";

export default function BookmarksPage() {
  const { bookmarks } = useJobs();

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-8">
          Saved Jobs ❤️
        </h1>

        {bookmarks.length === 0 ? (
          <div className="text-center py-20">

  <h2 className="text-3xl mb-4">
    ❤️
  </h2>

  <h3 className="text-2xl font-bold">
    No Saved Jobs
  </h3>

  <p className="text-slate-400 mt-3">
    Start bookmarking jobs to see them here.
  </p>

</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarks.map((job) => (
              <JobCard
                key={job.id}
                job={job}
              />
            ))}
          </div>
        )}

      </div>
    </>
  );
}