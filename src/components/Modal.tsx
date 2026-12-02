import { useEffect, type FormEvent, type ReactNode } from 'react';

// Всплывающее окно с формой. Закрывается по Esc, клику на фон или кнопке «Отмена».
export function Modal({ title, onClose, onSubmit, submitLabel, onDelete, children }: {
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  submitLabel: string;
  onDelete?: () => void; // если передать — появится красная кнопка «Удалить»
  children: ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2>{title}</h2>
        <div className="form-fields">{children}</div>
        <div className="modal-actions">
          {onDelete && (
            <button type="button" className="btn btn-danger" onClick={onDelete}>
              Удалить
            </button>
          )}
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Отмена
          </button>
          <button type="submit" className="btn btn-primary">
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}

// Поле формы с подписью
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}
