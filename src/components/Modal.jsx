import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { X } from 'lucide-react'

// Native <dialog>: focus trapping, Esc to close and focus restore come built in.
export default function Modal({ eyebrow, title, onClose, children, footer, narrow }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    if (!dialog.open) dialog.showModal()
    return () => {
      dialog.close()
      previous?.focus?.()
    }
  }, [])

  useEffect(() => {
    ref.current.querySelector('.modal-body').scrollTop = 0
  }, [title])

  return (
    <dialog
      ref={ref}
      className={narrow ? 'modal narrow' : 'modal'}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <motion.div className="modal-box" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
        <div className="modal-head">
          <div>
            {eyebrow && <p>{eyebrow}</p>}
            <h2 id="modal-title">{title}</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </motion.div>
    </dialog>
  )
}
