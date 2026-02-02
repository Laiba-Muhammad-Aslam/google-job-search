export default function Header() {
  return (
    <div className="bg-[#2C2C2D] p-4 border-b border-gray-700 fixed w-[100%] mb-5">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl text-white font-semibold">Jobs</h1>

             <button className="bg-[#ADC9F8] text-[#202124] px-4 py-2 rounded-full text-sm font-medium">
                Follow
              </button>
          </div>
          

          <div className="flex gap-6">
            <button className="text-sm text-white border-b-2 border-blue-500 pb-2  font-medium cursor-pointer">
              Job postings
            </button>
            <button className="text-sm text-gray-400 hover:text-white pb-2 cursor-pointer">
              Saved jobs
            </button>
            <button className="text-sm text-gray-400 hover:text-white pb-2 cursor-pointer">
              Following
            </button>
          </div>
        </div>
  )
}
