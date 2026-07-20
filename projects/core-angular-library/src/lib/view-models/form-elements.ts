import { AbstractControl, FormControl } from '@angular/forms';
import { DateTime } from 'luxon';
import { Colors } from '../enums/colors';

export interface FileExtended extends File {
  raw?: string;
}

export interface FormElementProperties {
  id?: string;
  label?: string;
  placeholder?: string;
  getErrorMessage?: (formControl: FormControl) => string | null | undefined;
  formControl?: FormControl | AbstractControl | null;
  width?: string;
  class?: string;
  active?: boolean;
  disabled?: boolean;
  required?: boolean;
  readonly?: boolean;
}

export interface DocumentSingleUploadProperties extends FormElementProperties {
  uploadedFileNote?: string;
  urlDownload: string | null;
  useWindowVisualizza?: boolean;
  visualizza: (urlDownload: string) => void;
  nomeFile: string;
  idAllegato: string;
  descrizione?: string;
  note?: string;
  accept?: string;
  useExternalUrlDownload?: boolean;
}

export interface InputProperties extends FormElementProperties {
  type?: string;
  maxLength?: string;
  value?: string;
  onChange?: (value: Event) => void;
  pattern?: string;
}

export interface InputNumberProperties extends InputProperties {
  max?: number;
  min?: number;
  pattern?: string;
  maxLength?: string;
}

export interface InputPasswordProperties extends InputProperties {}

export interface TextAreaProperties extends InputProperties {
  rows?: number;
  resize?: string;
  maxLength?: string;
}

export interface InputFileProperties extends FormElementProperties {
  multiple?: boolean;
  handleUpload?: CallableFunction;
  accept?: string;
  files?: File[] | null | FileExtended[];
  handleRemove?: CallableFunction;
}

export interface DateTimePickerProperties extends FormElementProperties {
  date?: DateTime | string | Date | null;
  minDate?: DateTime | null;
  maxDate?: DateTime | null;
  changeCallback: (value: DateTime | string | Date | null) => void;
}

export interface DatePickerProperties extends FormElementProperties {
  date?: DateTime | null;
  minDate?: DateTime | null;
  maxDate?: DateTime | null;
}

export interface DateRangePickerProperties extends FormElementProperties {
  date?: string | DateTime | Date | null;
  minDate?: DateTime | null;
  maxDate?: DateTime | null;
  enableTime?: boolean;
  changeCallback?: (value: DateTime | string | Date | null) => void;
}

export interface SelectItem {
  value: string;
  label: string;
}

export interface MultiSelectAutoAddProperties extends FormElementProperties {
  tags?: string[];
  tagInput?: string;
}

export interface OtpProperties {
  id: string;
  boxNumber?: number;
  type?: string;
  handleChange?: (value: string) => void;
  formControl?: FormControl | null;
}

export interface SelectProperties extends FormElementProperties {
  options?: SelectItem[];
  placeholderValue?: string | null | undefined;
  value?: string;
  handleChange?: (element?: string) => void;
}

export interface SelectAutocompleteProperties extends SelectProperties {
  position?: string;
  serverSearch?: boolean;
  errorMessage?: string;
  minSearchLength?: number;
  onSelectOption?: (option: SelectItem, isOnChange?: boolean) => void;
  clearCallEvnt?: boolean;
  onClear?: () => void;
  search?: (term: string) => void;
}

export interface RadioItem {
  value: string;
  label: string;
}

export interface RadioProperties extends FormElementProperties {
  items: RadioItem[];
  onChange?: (value: string) => void;
  inline?: boolean;
}

export interface CheckboxProperties extends FormElementProperties {
  bgWhite?: boolean;
  color?: Colors;
  useValue?: boolean;
  value?: boolean;
  changeEvent?: () => void;
  handleChange?: (value: boolean, formControl?: FormControl | null) => void;
}
