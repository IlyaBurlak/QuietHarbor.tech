import type { ReactNode } from 'react';

interface Props {
  title: string;
  /** Серое число рядом с заголовком: «Календарь 12». */
  count?: number;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Крупный заголовок страницы с числом, описанием и действиями справа. */
export function PageHeader({ title, count, description, actions, className }: Props) {
  return (
    <header className={className ? `page-header ${className}` : 'page-header'}>
      <div className="page-header__text">
        <h1 className="page-title">
          {title}
          {count !== undefined && <span className="page-title__count">{count}</span>}
        </h1>
        {description && <div className="page-header__desc">{description}</div>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}
