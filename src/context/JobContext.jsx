"use client";

import { createContext, useContext, useEffect, useState } from "react";

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);

  const saved = localStorage.getItem("bookmarks");

  if (saved) {
    setBookmarks(JSON.parse(saved));
  }
}, []);

  useEffect(() => {
    const saved = localStorage.getItem("bookmarks");

    if (saved) {
      setBookmarks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "bookmarks",
      JSON.stringify(bookmarks)
    );
  }, [bookmarks]);

  const addBookmark = (job) => {
    const exists = bookmarks.find(
      (item) => item.id === job.id
    );

    if (!exists) {
      setBookmarks([...bookmarks, job]);
    }
  };

  const removeBookmark = (id) => {
    setBookmarks(
      bookmarks.filter((job) => job.id !== id)
    );
  };
if (!mounted) {
  return null;
}
  return (
    
    <JobContext.Provider
      value={{
        bookmarks,
        addBookmark,
        removeBookmark,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => useContext(JobContext);