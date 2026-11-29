import { useState } from 'react';
import { Gift } from 'lucide-react';
import type { ItemImageDto } from '@wishlist/shared';
import { fileUrl } from '@/shared/lib';
import { ItemPhoto } from './item-photo';

/** Главное фото товара или заглушка, если фото нет. */
export function ItemCover({ images, alt }: { images: ItemImageDto[]; alt: string }) {
  const main = images.find((i) => i.isMain) ?? images[0];
  const [failedKey, setFailedKey] = useState<string>();
  const hasImage = main && main.fileKey !== failedKey;
  return (
    <div className="item-cover">
      {hasImage ? (
        <ItemPhoto
          src={fileUrl(main.fileKey)}
          alt={alt}
          width={400}
          height={500}
          loading="lazy"
          onError={() => setFailedKey(main.fileKey)}
        />
      ) : (
        <span
          className="item-cover__stub"
          role="img"
          aria-label={main ? 'Фото недоступно' : 'Фото не добавлено'}
        >
          <Gift size={32} aria-hidden />
        </span>
      )}
    </div>
  );
}
