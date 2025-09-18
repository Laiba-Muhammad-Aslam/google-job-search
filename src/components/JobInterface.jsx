import { useState } from "react"
import JobList from "./JobList"
import JobDetail from "./JobDetail"
import jobs from "../data/jobsData"

export default function JobInterface() {
  const [selectedJob, setSelectedJob] = useState(null)

  return (
    <div className="h-screen bg-[#2C2C2D] text-white flex">
      <div className={`${selectedJob ? "w-2/5" : "w-2/5"} transition-all`}>
        <JobList 
          jobs={jobs} 
          selectedJob={selectedJob} 
          setSelectedJob={setSelectedJob} 
        />
      </div>

      
      {selectedJob && (
        <JobDetail 
          job={selectedJob} 
          setSelectedJob={setSelectedJob} 
        />
      )}
    </div>
  )
}
