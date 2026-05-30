import React from 'react';
import * as Icons from 'lucide-react';

export default function Toast({ toasts }) {
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((t) => {
        // Select matching icons based on type
        let Icon = Icons.Info;
        if (t.type === 'success') Icon = Icons.CheckCircle2;
        if (t.type === 'warning') Icon = Icons.AlertTriangle;
        if (t.type === 'danger') Icon = Icons.AlertCircle;

        return (
          <div key={t.id} className={`toast ${t.type || 'info'}`}>
            <Icon size={18} />
            <span>{t.message}</span>
          </div>
        );
      })}
    </div>
  );
}
