'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function FavButton({ label = 'Save', className = '' }) {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className={`tw-icon-btn ${className}`} aria-pressed={on} aria-label={on ? `Remove ${label} from saved` : `Save ${label}`} onClick={() => setOn((v) => !v)}>
      <Heart size={14} />
    </button>
  );
}
