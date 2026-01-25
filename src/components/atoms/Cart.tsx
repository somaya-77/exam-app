import Link from 'next/link';
import Image from 'next/image';
import { Subject } from '@/lib/types/types';


export default function Cart({ subject }: { subject: Subject }) {
  return (
    <div className="relative w-full aspect-3/4 overflow-hidden shadow-lg ">
      <Link href={`/exams`} className="block w-full h-full">
        <div className="relative w-full h-full group">
          <Image
            src={subject.icon}
            alt={subject.name}
            fill 
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: 'cover' }} 
            className="transition-transform duration-300 group-hover:scale-110"
          />

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[92%] bg-blue-500/40 backdrop-blur-md text-white py-2 px-4 border border-white/20">
            <span className="font-semibold text-sm md:text-base block text-center">
              {subject.name}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

