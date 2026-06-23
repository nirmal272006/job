import jobs from "@/data/jobs";

const Stats = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-slate-800 p-6 rounded-xl">
          <h2 className="text-4xl font-bold text-cyan-400">
            {jobs.length}
          </h2>
          <p className="text-slate-400 mt-2">
            Total Jobs
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h2 className="text-4xl font-bold text-cyan-400">
            {new Set(jobs.map((job) => job.company)).size}
          </h2>
          <p className="text-slate-400 mt-2">
            Companies
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h2 className="text-4xl font-bold text-cyan-400">
            1000+
          </h2>
          <p className="text-slate-400 mt-2">
            Applications
          </p>
        </div>

      </div>

    </section>
  );
};

export default Stats;