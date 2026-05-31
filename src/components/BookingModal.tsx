"use client";

import React, { useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultBranch?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  defaultBranch = "oeder-weg",
}: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    branch: defaultBranch,
    service: "manicure",
    date: "",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful form submission (Integrable with Firebase Firestore in the future)
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        branch: defaultBranch,
        service: "manicure",
        date: "",
        time: "",
      });
      onClose();
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 className="modal-title font-title">Termin Buchen</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        
        <div className="modal-body">
          {submitted ? (
            <div className="text-center py-8">
              <div className="pulse-dot mx-auto mb-4"></div>
              <h3 className="text-xl font-medium text-[var(--color-brand-gold)] mb-2 font-title">
                Vielen Dank!
              </h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                Wir haben Ihre Anfrage erhalten. Wir werden Sie in Kürze telefonisch kontaktieren, um den Termin zu bestätigen.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  required
                  placeholder="Ihr Name"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label">Telefonnummer</label>
                <input
                  type="tel"
                  required
                  placeholder="+49 123 456789"
                  className="form-input"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label className="form-label">Studio Filiale</label>
                <select
                  className="form-select"
                  value={formData.branch}
                  onChange={(e) =>
                    setFormData({ ...formData, branch: e.target.value })
                  }
                >
                  <option value="oeder-weg">Kyo Nails Oeder Weg (Frankfurt)</option>
                  <option value="nordend">Kyo Nails Nordend (Frankfurt)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Behandlung</label>
                <select
                  className="form-select"
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                >
                  <option value="manicure">Maniküre (inkl. Russian Manicure)</option>
                  <option value="pedicure">Pediküre (inkl. Fußpflege)</option>
                  <option value="nail-design">Nail Art & Kreativ-Design</option>
                  <option value="wimpern">Wimpernverlängerung (Lashes)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4 form-group">
                <div>
                  <label className="form-label">Datum</label>
                  <input
                    type="date"
                    required
                    className="form-input"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="form-label">Uhrzeit</label>
                  <input
                    type="time"
                    required
                    className="form-input"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({ ...formData, time: e.target.value })
                    }
                  />
                </div>
              </div>

              <button type="submit" className="form-submit">
                Terminanfrage senden
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
