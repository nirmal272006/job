"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import JobCard from "@/components/JobCard";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";


import jobs from "@/data/jobs";

export default function Home() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

const filteredJobs = jobs.filter((job) => {
  const matchesSearch =
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" || job.type === filter;

  return matchesSearch && matchesFilter;
});

  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <h2 className="text-3xl font-bold mb-8">
          Latest Jobs
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          ))}

        </div>

      </section>
      <Footer />
    </>
  );
}