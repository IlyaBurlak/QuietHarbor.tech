import { useState, type ComponentPropsWithoutRef } from 'react';

type Props = Omit<ComponentPropsWithoutRef<'img'>, 'onLoad'> & { src: string };

export function ItemPhoto({ className, onError, src, ...props }: Props) {
  const [settledSrc, setSettledSrc] = useState<string>();

  return (
    <img
      {...props}
      src={src}
      className={className ? `item-photo ${className}` : 'item-photo'}
      decoding="async"
      data-loaded={settledSrc === src ? '' : undefined}
      onLoad={() => setSettledSrc(src)}
      onError={(event) => {
        setSettledSrc(src);
        onError?.(event);
      }}
    />
  );
}
