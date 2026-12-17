import { useState } from "react";
import { X, Bot, Cpu } from "lucide-react";
import Modal from "./Modal";

export default function RobotCard({ name, image, note, detail, tags = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="robot" onClick={() => setOpen(true)}>
        <div className="robot-photo">
          <img src={image} alt={name} />
        </div>
        <h4 className="robot-name with-ico"><span className="dot dot-sm"><Bot size={13} strokeWidth={1.6} /></span>{name}</h4>
        <p className="robot-note with-ico"><Cpu size={13} strokeWidth={1.5} />{note}</p>
      </button>

      {open && (
        <Modal onClose={() => setOpen(false)} maxWidth={480}>
          <div className="modal-head">
            <div className="modal-title">{name}</div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close">
              <X size={17} strokeWidth={1.6} />
            </button>
          </div>
          <div className="robot-modal-photo">
            <img src={image} alt={name} />
          </div>
          {detail && <p className="modal-text">{detail}</p>}
          {tags.length > 0 && (
            <div className="modal-tags">
              {tags.map((t) => <span key={t}>{t}</span>)}
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
