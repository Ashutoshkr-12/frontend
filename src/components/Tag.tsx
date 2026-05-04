import type { ReactNode } from 'react';

type TagProps = {
  children: ReactNode;
  live?: boolean;
};

export function Tag({ children, live }: TagProps) {
  return (
    <div className="tag">
      {live && <span className="live-dot" />}
      {children}
    </div>
  );
}
