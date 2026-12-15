import React from 'react';

type Props = { label: string; title: string; subtitle: string };
export default function PageIntro({ label, title, subtitle }: Props) {
  return <header className="page-intro"><p className="page-label">{label}</p><h1>{title}<span>.</span></h1><p className="page-subtitle">{subtitle}</p></header>;
}
