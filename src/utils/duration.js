//  const time = jobs.map((job) => {
//     console.log(timeAgo(job.timeAgo));
//   })




export default function duration(postedDate) {
  const now = new Date();
  const posted = new Date(postedDate);
  const seconds = Math.floor((now - posted) / 1000);

if (seconds < 60) {
    return `${seconds} seconds ago`;
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min ago`;
  } else if (seconds < 86400) {
    const hours = Math.floor(seconds / 3600);
    return `${hours} hr ago`;
  } else if (seconds < 2592000) {
    const days = Math.floor(seconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else if (seconds < 31536000) {
    const months = Math.floor(seconds / 2592000);
    return `${months} month${months > 1 ? 's' : ''} ago`;
  } else {
    const years = Math.floor(seconds / 31536000);
    return `${years} year${years > 1 ? 's' : ''} ago`;
  }
}
// console.log(duration("2025-09-15T10:00:00Z")); 
// console.log(duration("2024-09-15T10:30:00Z")); 
// console.log(duration("2025-09-17T14:45:00.000Z")); 
// console.log(duration("2025-09-17T14:48:00.000Z"));
