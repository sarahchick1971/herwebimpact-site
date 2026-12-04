'use client';

import { useEffect, useRef, useState } from 'react';

// Makes the report text larger. It adds the "big" class to the surrounding .report article.
export default function LargerTextButton() {
  const [big, setBig] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    ref.current?.closest('.report')?.classList.toggle('big', big);
  }, [big]);

  return (
    <button type="button" className="btn ghost" id="bigtext" aria-pressed={big} ref={ref} onClick={() => setBig(!big)}>
      {big ? 'Normal text size' : 'Larger text'}
    </button>
  );
}
