import React from 'react'
import JobCard from './JobCard'
// import jobs from '../data/jobsData'

export default function JobList({jobs, selectedJob, setSelectedJob}) {
  console.log("Inside Job List",jobs);
  return (
    // <div>
    //     {/* <JobCard /> */}
    // </div>

    <div className="overflow-y-auto h-full mt-30">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isSelected={selectedJob?.id === job.id} 
          setSelectedJob={setSelectedJob} 
        />
      ))}
    </div>
   

  )
}
