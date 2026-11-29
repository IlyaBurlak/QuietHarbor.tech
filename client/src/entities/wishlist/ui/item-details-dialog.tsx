import { Modal } from 'antd';
import type { WishlistItemDto } from '@wishlist/shared';
import { ItemDetails } from './item-details';

export function ItemDetailsDialog({
  item,
  onClose,
}: {
  item?: WishlistItemDto;
  onClose: () => void;
}) {
  return (
    <Modal
      open={Boolean(item)}
      title={item?.title}
      onCancel={onClose}
      className="gift-detail-dialog"
      rootClassName="gift-detail-overlay"
      closable={{ 'aria-label': 'Закрыть' }}
      transitionName="ant-fade"
      width={880}
      centered
      footer={null}
      destroyOnHidden
    >
      {item && <ItemDetails key={item.id} item={item} />}
    </Modal>
  );
}
