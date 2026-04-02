import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-5xl flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-uniazBlue text-white flex items-center justify-center font-bold text-xl rounded border-2 border-uniazGreen relative overflow-hidden">
            <span className="relative z-10">A</span>
            {/* Simulating the nodes design partially */}
            <div className="absolute inset-0 border-[4px] border-uniazBlue rounded-full transform scale-150 opacity-20"></div>
          </div>
          <span className="font-extrabold text-2xl text-uniazBlue tracking-tight opacity-90">Uniaz</span>
        </Link>
        <div className="flex gap-4">
          <Link href="/" className="text-gray-600 hover:text-uniazBlue font-medium transition-colors cursor-pointer">
            Elanlar
          </Link>
        </div>
      </div>
    </nav>
  );
}
