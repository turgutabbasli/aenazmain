import AnnouncementCard from '@/components/AnnouncementCard';
import fs from 'fs';
import path from 'path';

export default async function Home() {
  const filePath = path.join(process.cwd(), 'data', 'announcements.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const announcements = JSON.parse(fileContents);

  return (
    <div className="space-y-8">
      <header className="py-8 border-b border-gray-100 flex flex-col items-center text-center">
        <h1 className="text-4xl font-black text-uniazBlue mb-4 tracking-tight">Ən Son Elanlar və Fürsətlər</h1>
        <p className="text-gray-500 text-lg max-w-2xl"> Tələbələr və gənclər üçün ən son könüllülük, təcrübə proqramları və digər faydalı fürsətləri kəşf edin.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {announcements.map((announcement: any) => (
          <AnnouncementCard
            key={announcement.id}
            id={announcement.id}
            title={announcement.title}
            excerpt={announcement.excerpt}
            date={announcement.date}
            views={announcement.views}
          />
        ))}
      </div>
    </div>
  );
}
