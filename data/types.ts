export interface Step {
  step: number;
  title: string;
  description: string;
}

export interface DocumentItem {
  name: string;
  note?: string;
}

export interface Section {
  id: string;
  title: string;
  content: string[];
  steps?: Step[];
  documents?: DocumentItem[];
  tips?: string[];
  warnings?: string[];
}

export interface Category {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  colorClass: string;
  bgClass: string;
  sections: Section[];
}
