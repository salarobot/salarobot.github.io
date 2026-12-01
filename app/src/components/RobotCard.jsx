import { useState } from "react";
import { X } from "lucide-react";
import Modal from "./Modal";

export default function RobotCard({ name, image, note, detail, tags = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="card robot-card"
        role="button"
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen(true)}
      >
        <div className="robot-photo">
          <img src={image} alt={name} />
        </div>
        <div className="robot-body">
          <h4>{name}</h4>
          <p>{note}</p>
        </div>
      </div>

      {open && (
        <Modal onClose={() => setOpen(false)} maxWidth={480}>
          <div className="modal-head">
            <div className="modal-title">{name}</div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close">
              <X size={16} strokeWidth={1.8} />
            </button>
          </div>
          <div className="robot-modal-photo">
            <img src={image} alt={name} />
          </div>
          {detail && <p style={{ marginTop: 18, fontSize: 14.5, color: "var(--ink-soft)", lineHeight: 1.7 }}>{detail}</p>}
          {tags.length > 0 && (
            <div className="project-tags" style={{ marginTop: 16 }}>
              {tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
