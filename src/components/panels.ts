export type PanelId = 'home' | 'projects' | 'experience' | 'about';

export const PANELS: { id: PanelId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
];
