export interface RichTextChange {
  deltaJson: string;
  html: string;
}

export interface RichTextProperties {
  text: string;
  dataChange?: (data: RichTextChange) => void;
  placeholder: string;
  label: string;
  readonly?: boolean;
}
