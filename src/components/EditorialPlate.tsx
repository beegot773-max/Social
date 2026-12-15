import { useState } from 'react';
import { Film, Gamepad2, Globe, Music, Trophy } from 'lucide-react';
import { ArticleCategory } from '../types/editorial';

interface EditorialImageProps {
  src?: string;
  alt: string;
  category: ArticleCategory;
  title: string;
  className?: string;
  aspectClass?: string;
}

const CATEGORY_ICONS: Record<ArticleCategory, typeof Film> = {
  Streaming: Film,
  Entertainment: Music,
  News: Globe,
  Sports: Trophy,
  Gaming: Gamepad2
};

export function EditorialImage({
  src,
  alt,
  category,
  title,
  className = '',
  aspectClass = 'aspect-[4/3]'
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const Icon = CATEGORY_ICONS[category];

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#EFEAE0] dark:bg-[#1E1D1A] border border-[#E4DFD5] dark:border-[#2C2A27] flex flex-col justify-between p-5 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-xs tracking-widest uppercase text-[#6E6A63] dark:text-[#9C968C]">
          <span>{category} Desk</span>
          <Icon className="w-4 h-4 text-[#B91C1C] dark:text-[#F87171]" strokeWidth={1.75} />
        </div>
        <p className="font-serif text-lg leading-snug text-[#181715] dark:text-[#F4F1EA] line-clamp-3">
          {title}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEAE0] dark:bg-[#1E1D1A] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
