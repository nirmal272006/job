import jobs from "@/data/jobs";

export default function JobDetails({ params }) {
  const job = jobs.find(
    (item) => item.id === Number(params.id)
  );

  if (!job) {
    return (
      <h1 className="text-center mt-20 text-3xl">
        Job Not Found
      </h1>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-5xl font-bold">
        {job.title}
      </h1>

      <p className="mt-4 text-violet-400 text-xl">
        {job.company}
      </p>

      <div className="mt-8 space-y-3 text-lg">
        <p>📍 {job.location}</p>
        <p>💼 {job.type}</p>
        <p>💰 {job.salary}</p>
        <p>⭐ {job.experience}</p>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold">
          Job Description
        </h2>

        <p className="mt-4 text-slate-300">
          {job.description}
        </p>
      </div>

      <button className="mt-10 bg-violet-600 px-6 py-3 rounded-lg">
        Apply Now
      </button>

    </div>
  );
}