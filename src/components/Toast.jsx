import { CloseIcon } from './Icons';

/**
 * Accessible status toast for clipboard copies, form reminders, and placeholder notices.
 */
export function Toast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <span>{message}</span>
      <button
        type="button"
        className="icon-btn"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        style={{ width: '30px', height: '30px', flexShrink: 0 }}
      >
        <CloseIcon size={14} />
      </button>
    </div>
  );
}
