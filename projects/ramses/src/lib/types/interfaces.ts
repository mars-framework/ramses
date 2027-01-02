export interface IPage {
  code: string;
  title: string;
  icon?: string;
  disabled?: boolean;
}

export interface IMenuItem {
  code: string;
  label: string;
  icon?: string;
  critical?: boolean;
}
