import Link from "next/link";
import { useJobs } from "@/context/JobContext";
import { usePathname } from "next/navigation";

const JobCard = ({ job }) => {
  const { addBookmark, removeBookmark, bookmarks } = useJobs();
  const isBookmarked = bookmarks.some((item) => item.id === job.id);
  const pathname = usePathname();
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-cyan-500 transition-all duration-300">

      <h2 className="text-2xl font-bold text-white">
        {job.title}
      </h2>

      <p className="text-cyan-400 mt-2">
        {job.company}
      </p>

      <div className="mt-4 space-y-2 text-slate-300">
        <p>📍 {job.location}</p>
        <p>💼 {job.type}</p>
        <p>💰 {job.salary}</p>
      </div>
<div className="mt-5">

  {pathname === "/bookmarks" ? (
  <button
    onClick={() => removeBookmark(job.id)}
    className="w-full mb-3 bg-red-600 hover:bg-red-700 py-2 rounded-lg"
  >
    Remove Bookmark
  </button>
) : (
  <button
    onClick={() => addBookmark(job)}
    className="w-full mb-3 bg-slate-700 hover:bg-cyan-600 py-2 rounded-lg"
  >
    ❤️ Save Job
  </button>
)}

  <Link
    href={`/jobs/${job.id}`}
    className="block text-center bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-lg"
  >
    View Details
  </Link>

</div>
      

    </div>
  );
};

export default JobCard;