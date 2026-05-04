import type { ReactNode } from 'react';
import { Tag } from './Tag';

type SectionIntroProps = {
  tag: string;
  title: ReactNode;
  text?: string;
  centered?: boolean;
};

export function SectionIntro({ tag, title, text, centered = true }: SectionIntroProps) {
  return (
    <div className={centered ? 'section-intro centered' : 'section-intro'}>
      <Tag>{tag}</Tag>
      <h2 className="section-h">{title}</h2>
      {text && <p className="muted">{text}</p>}
    </div>
  );
}
