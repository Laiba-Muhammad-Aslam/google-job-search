import { Clock, BriefcaseBusiness, Bookmark, Share } from 'lucide-react';
import duration from '../utils/duration';

const JobCard = ({ job, isSelected, setSelectedJob }) => (
  <div
    className={`bg-[#2C2C2D] p-4 border-b border-gray-700 cursor-pointer transition-colors ${isSelected ? 'bg-blue-900/50 border-blue-600' : 'hover:bg-gray-800'
      }`}
    onClick={() => {
      console.log(job)
      setSelectedJob(job)
    }
    }
  >
    <div className="flex gap-3">
      {job.imgUrl ? (
        <div className="w-12 h-12 rounded-lg object-cover overflow-hidden">
          <img src={job.imgUrl} alt={job.company} />
        </div>
      ) : (
        <div className={`w-12 h-12 rounded-lg ${job.logoColor} flex items-center justify-center text-white font-semibold text-sm`}>
          {job.logo}
        </div>
      )

      }
      <div className="flex-1">
        <h3 className="text-white font-medium text-sm mb-1 line-clamp-2 hover:underline decoration-solid decoration-2">
          {job.title}
        </h3>
        <p className="text-gray-400 text-sm mb-2">{job.company}</p>
        <p className="text-gray-500 text-xs mb-2">
          {job.location} • {job.source}
        </p>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            {duration(job.timeAgo)}
          </div>
          <div className="flex items-center gap-1">
            <BriefcaseBusiness size={12} />
            {job.type}
          </div>
        </div>
      </div>
      <div className="flex gap-4">
        <Bookmark className="w-10 h-10 border-1 p-2 rounded-full text-[#A8C7FA] hover:text-white cursor-pointer" />
        <Share className="w-10 h-10 border-1 p-2 rounded-full text-[#A8C7FA] hover:text-white cursor-pointer" />
      </div>
    </div>
  </div>
);

export default JobCard;