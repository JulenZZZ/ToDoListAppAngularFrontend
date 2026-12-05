/** The colors a label can have; the API stores the name and the app draws the shade. */
export const LABEL_COLORS = ['red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink', 'gray'] as const;
export type LabelColor = (typeof LABEL_COLORS)[number];

/** Longest label name the API accepts. */
export const LABEL_NAME_MAX = 30;

export interface Label {
  id: number;
  name: string;
  color: LabelColor;
}

/** Body for creating or changing a label. */
export type LabelChanges = Pick<Label, 'name' | 'color'>;
