import { X, Clock, BriefcaseBusiness } from 'lucide-react';
import duration from '../utils/duration';

export default function JobDetail({ job, setSelectedJob }) {
  return (
    <div className="w-3/5 bg-[#2C2C2D] border-1 border-gray-700 flex flex-col h-screen mt-27">
      <div className='p-6 flex items-center gap-4 justify-between'>
        <div className='flex items-center gap-4'>
          {
            job.imgUrl ? (
              <div className="w-10 h-10 object-cover overflow-hidden">
                <img src={job.imgUrl} alt={job.company} />
              </div>
            ) : (
              <div className={`w-10 h-10 ${job.logoColor} flex items-center justify-center text-white font-semibold text-sm`}>
                {job.logo}
              </div>
            )
          }
          {job.company}
        </div>

        <button
          onClick={() => setSelectedJob(null)}
          className="cursor-pointer text-gray-400 hover:text-white"
        >
          <X size={24} />
        </button>
      </div>
      <div className="px-6 border-b border-gray-700">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl font-semibold text-white">
            {job.title}
          </h1>
          {/* <button
            onClick={() => setSelectedJob(null)}
            className="text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button> */}
        </div>

        <div className="flex items-center gap-2 text-gray-400 mb-4">
          <span>{job.company}</span>
          <span>•</span>
          <span>{job.location}</span>
          <span>•</span>
          <span>{job.source}</span>
        </div>

        <div className="flex items-center gap-6 text-sm text-gray-400 mb-6">
          <div className="flex items-center gap-1">
            <Clock size={16} /> {duration(job.timeAgo)}
          </div>
          <div className="flex items-center gap-1">
            <BriefcaseBusiness size={16} /> {job.type}
          </div>
          <div className="flex items-center gap-1">
            <span>{job.degreeRequired}</span>
          </div>
        </div>

        <div className="flex items-center justify-start gap-3 mb-4 border-t border-gray-700 pt-5">
          <button className="bg-[#ADC9F8] text-[#202124] px-6 py-2 rounded-full font-medium cursor-pointer">
            Apply {job.source}
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4 text-white">Job description</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          {job.description}
        </p>
      </div>
    </div>
  )
}
