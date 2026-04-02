import { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import WhatsAppShareButton from '@/components/WhatsAppShareButton';

// Utility to fetch announcement data
const getAnnouncementData = (id: string) => {
  const filePath = path.join(process.cwd(), 'data', 'announcements.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const announcements = JSON.parse(fileContents);
  return announcements.find((a: any) => a.id === id);
};

// Generate OpenGraph metadata for WhatsApp sharing
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const data = getAnnouncementData(params.id);

  if (!data) {
    return {
      title: 'Elan Tapılmadı',
    };
  }

  return {
    title: `${data.title} | Uniaz`,
    description: data.excerpt,
    openGraph: {
      title: data.title,
      description: data.excerpt,
      images: [
        {
          url: data.thumbnail,
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
    },
  };
}

export default function AnnouncementDetail({ params }: { params: { id: string } }) {
  const data = getAnnouncementData(params.id);

  if (!data) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-gray-800">Elan tapılmadı</h1>
        <Link href="/" className="text-uniazBlue underline mt-4 inline-block">Ana səhifəyə qayıt</Link>
      </div>
    );
  }

  // Define public URL
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://uniaz.info';
  const shareUrl = `${siteUrl}/announcement/${params.id}`;

  const formattedDate = new Date(data.date).toLocaleDateString('az-AZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Thumbnail */}
      <div className="w-full h-72 sm:h-96 bg-gray-50 flex items-center justify-center overflow-hidden relative">
        <img 
          src={data.thumbnail} 
          alt={data.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>

      <div className="p-8 md:p-12 -mt-10 relative z-10 bg-white rounded-t-3xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium mb-5">
            <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full">{formattedDate}</span>
            <span className="flex items-center gap-1.5 bg-[#f0fff0] text-gray-700 px-4 py-1.5 rounded-full border border-uniazGreen/20">
              <svg className="w-4 h-4 text-uniazGreen" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {data.views} Baxış
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-uniazBlue mb-6 leading-tight">
            {data.title}
          </h1>
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-600 mb-12 whitespace-pre-line leading-relaxed">
          {data.description}
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-10 border-t border-gray-100">
          <a
            href={data.registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-uniazBlue hover:bg-uniazBlue/90 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-md hover:shadow-lg text-lg flex items-center justify-center gap-2"
          >
            İndi Müraciət Et
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          <WhatsAppShareButton title={data.title} url={shareUrl} />
        </div>
      </div>
    </article>
  );
}
