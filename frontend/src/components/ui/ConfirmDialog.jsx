import Modal from './Modal';

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  danger = false,
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth="max-w-md">
      <p className="text-sm text-[#858398] mb-6">{message}</p>
      <div className="flex items-center justify-end gap-3">
        <button type="button" onClick={onClose} className="cx-btn-secondary">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className={`inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium text-white transition-colors ${
            danger
              ? 'bg-rose-600 hover:bg-rose-700'
              : 'bg-[#8064E9] hover:bg-[#6C4FD9]'
          }`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
