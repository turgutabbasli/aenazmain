import Link from 'next/link';
import { useMemo } from 'react';

interface Props {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  views: number;
}

function getRelativeTime(dateString: string) {
  const dateStr = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - dateStr.getTime();
  const diffInMins = Math.floor(diffInMs / 60000);
  const diffInHours = Math.floor(diffInMins / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInDays > 0) return `${diffInDays} gün əvvəl`;
  if (diffInHours > 0) return `${diffInHours} saat əvvəl`;
  if (diffInMins > 0) return `${diffInMins} dəqiqə əvvəl`;
  return 'İndi';
}

export default function AnnouncementCard({ id, title, excerpt, date, views }: Props) {
  const relativeTime = useMemo(() => getRelativeTime(date), [date]);

  return (
    <Link href={`/announcement/${id}`} className="block group h-full">
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between">
        <div>
          <h3 className="font-extrabold text-xl text-uniazBlue group-hover:text-uniazBlue/80 transition-colors mb-3 line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
            {excerpt}
          </p>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400 font-medium pt-4 border-t border-gray-50">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {relativeTime}
          </div>
          <div className="flex items-center gap-1.5 bg-[#f0fff0] text-gray-600 px-2 py-1 rounded-md">
            <svg className="w-4 h-4 text-uniazGreen" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {views} Baxış
          </div>
        </div>
      </div>
    </Link>
  );
}
