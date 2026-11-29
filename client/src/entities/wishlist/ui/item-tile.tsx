import { useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { WishlistItemDto } from '@wishlist/shared';
import { formatPrice } from '../lib/format';
import { ItemCover } from './item-cover';
import { PriorityStars } from './priority-stars';

interface Props {
  item: WishlistItemDto;
  /** Если задан, вся карточка — ссылка. */
  href?: string;
  onOpen?: () => void;
  /** Кнопки поверх фото (меню, перетаскивание). */
  tools?: ReactNode;
  /** Блок под карточкой (например, бронь). */
  footer?: ReactNode;
  dimmed?: boolean;
}

/** Карточка товара: крупное фото, ниже название, цена и приоритет. */
export function ItemTile({ item, href, onOpen, tools, footer, dimmed }: Props) {
  const titleId = useId();
  const price = formatPrice(item.price, item.currency);
  const opener = href ? (
    <Link to={href} className="tile__link" aria-labelledby={titleId} />
  ) : onOpen ? (
    <button
      type="button"
      className="tile__link"
      aria-labelledby={titleId}
      aria-haspopup="dialog"
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        onOpen();
      }}
    />
  ) : null;
  return (
    <article className={`tile${dimmed ? ' is-dimmed' : ''}`}>
      {opener}
      <div className="tile__media">
        <ItemCover images={item.images} alt={item.title} />
        {tools && <div className="tile__tools">{tools}</div>}
      </div>
      <h3 id={titleId} className="tile__title">{item.title}</h3>
      <div className="tile__meta">
        <span className="tile__price">{price ?? 'Цена не указана'}</span>
        <PriorityStars value={item.priority} />
      </div>
      {footer && <div className="tile__footer">{footer}</div>}
    </article>
  );
}
