import { useEffect, useId, useRef, useState } from 'react';
import { Badge, Button, Skeleton, Typography } from 'antd';
import { Bell, CheckCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  describeNotification,
  useMarkRead,
  useNotifications,
  useNotificationSummary,
} from '@/entities/notification';
import { UserAvatar } from '@/entities/user';

const when = (iso: string) =>
  new Date(iso).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

function NoticeList({ id, onClose }: { id: string; onClose: () => void }) {
  const panel = useRef<HTMLElement>(null);
  const { data, isPending, isError, refetch } = useNotifications();
  const { data: summary } = useNotificationSummary();
  const mark = useMarkRead();

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section
      ref={panel}
      id={id}
      className="notice-pop"
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
    >
      <div className="notice-pop__head">
        <strong id={`${id}-title`}>Уведомления</strong>
        <Button
          type="text"
          size="small"
          icon={<CheckCheck size={14} aria-hidden />}
          loading={mark.all.isPending}
          aria-disabled={!summary?.unread}
          onClick={() => {
            if (summary?.unread) mark.all.mutate();
          }}
        >
          Прочитать все
        </Button>
      </div>
      <div className="notice-pop__body" aria-busy={isPending}>
        {isPending && <Skeleton active paragraph={{ rows: 3 }} title={false} />}
        {isError && (
          <p role="alert">
            Не удалось загрузить.{' '}
            <Button type="link" size="small" onClick={() => void refetch()}>
              Повторить
            </Button>
          </p>
        )}
        {data && data.length === 0 && (
          <p className="muted notice-pop__empty">Пока ничего нового.</p>
        )}
        {data && data.length > 0 && (
          <ul className="notice-list">
            {data.slice(0, 15).map((n) => {
              const { text, to } = describeNotification(n);
              return (
                <li key={n.id}>
                  <Link
                    to={to}
                    className={`notice${n.read ? '' : ' is-unread'}`}
                    onClick={(event) => {
                      if (!n.read) mark.one.mutate(n.id);
                      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                        onClose();
                      }
                    }}
                  >
                    {n.actor ? (
                      <UserAvatar
                        fullName={n.actor.fullName}
                        avatarKey={n.actor.avatarKey}
                        size={36}
                      />
                    ) : (
                      <span className="notice__icon" aria-hidden>
                        <Bell size={18} />
                      </span>
                    )}
                    <span className="notice__text">
                      <Typography.Text strong={!n.read}>{text}</Typography.Text>
                      <Typography.Text type="secondary">{when(n.createdAt)}</Typography.Text>
                    </span>
                    {!n.read && <span className="notice__dot" aria-label="Не прочитано" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <p className="muted notice-pop__foot">О бронях подарков здесь ничего нет: это сюрприз.</p>
    </section>
  );
}

/** Колокольчик с числом непрочитанных; по нажатию рядом открывается небольшое окно со списком. */
export function NotificationsPopover() {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const { data: summary } = useNotificationSummary();
  const unread = summary?.unread ?? 0;

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onEscape);
    };
  }, [open]);

  return (
    <div ref={root}>
      <button
        ref={trigger}
        type="button"
        className="circle-btn"
        aria-label={unread > 0 ? `Уведомления, непрочитанных: ${unread}` : 'Уведомления'}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((previous) => !previous)}
      >
        <Badge count={unread} size="small" offset={[2, -2]}>
          <Bell size={22} aria-hidden />
        </Badge>
      </button>
      {open && <NoticeList id={id} onClose={() => setOpen(false)} />}
    </div>
  );
}
