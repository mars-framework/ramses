import { afterRenderEffect, Component, computed, inject, input, model, OnInit, signal, viewChild } from '@angular/core';
import { TCDKYOrigin, TMenuOrigin } from '../../../../types/types';
import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { CdkConnectedOverlay, Overlay } from '@angular/cdk/overlay';
import { Listbox, Option } from '@angular/aria/listbox';
import { AccordPipe } from '../../../../pipes/accord-pipe';

export interface ISelectOption {
  value: string;
  label: string;
  description?: string;
  icon?: string;
}
export type TButtonTheme = 'select' | 'ghost-button';

@Component({
  imports: [
    Combobox,
    CdkConnectedOverlay,
    ComboboxPopup,
    Listbox,
    ComboboxWidget,
    Option,
    AccordPipe
  ],
  selector: 'm-select',
  styleUrl: './select.scss',
  templateUrl: './select.html',
})
export class Select implements OnInit {
  private readonly overlay = inject(Overlay);
  scrollStrategy = this.overlay.scrollStrategies.block();

  // Inputs
  placeholder = input<string>('Choisissez une option');
  buttonTheme = input<TButtonTheme>('select');
  disabled = input<boolean>(false);
  defaultValue = input<string|undefined>(undefined);

  options = input<ISelectOption[]>([]);
  multiSelect = input<boolean>(false);
  menuOrigin = input<TMenuOrigin>('start');
  menuMaxWidth = input<string|undefined>(undefined);

  // Model
  selectedValues = model<string[]>([]);

  // Internal work
  combobox = viewChild(Combobox);
  list = viewChild(Listbox);
  popupExpanded = signal<boolean>(false);

  // Displayed items
  displayedIcon = computed<string>(() => {
    const values: string[] = this.selectedValues();
    const val: string = values.length > 0 ? values[0] : '';
    const option = this.options().find((option) => option.value === val);
    return option?.icon ?? '';
  });

  displayedValue = computed<string>(() => {
    const values: string[] = this.selectedValues();
    if (values.length > 0) {
      const firstOption: ISelectOption|undefined = this.options().find((option) =>
        option.value === values[0]
      );
      if (firstOption) {
        if (values.length === 1) {
          return firstOption?.label;
        }
        return `${firstOption?.label} + ${values.length - 1}`;
      }
    }
    return "";
  });

  // Popup settings
  menuPosition = signal<TCDKYOrigin>('bottom');
  overlayY = computed<TCDKYOrigin>(() =>
    this.menuPosition() == 'top' ? 'bottom' : 'top'
  );
  offsetY = computed<number>(() => this.menuPosition() == 'top' ? -4 : 4);
  // Popup dimension
  defaultHeight: number = 350;
  popupHeight = signal<number>(this.defaultHeight);

  constructor() {
    afterRenderEffect((): void => {
      this.list()?.scrollActiveItemIntoView();
    });
  }

  ngOnInit(): void {
    this.changeSelection([]);
  }

  protected addDefaultValueToSelection(newSelection: string[]): string[] {
    if (this.defaultValue()) {
      if (newSelection.includes(this.defaultValue()!) && !this.multiSelect()) {
        newSelection = newSelection.filter(item => item !== this.defaultValue());
      }
      if (newSelection.length == 0) {
        if (this.options().some(option => option.value === this.defaultValue())) {
          newSelection.push(this.defaultValue()!);
        }
      }
    }

    return newSelection;
  }

  changeSelection(newSelection: string[]): void {
    this.selectedValues.set(this.addDefaultValueToSelection(newSelection));
  }

  clearSelection(): void {
    this.selectedValues.set(this.addDefaultValueToSelection([]));
    this.close();
  }

  close(): void {
    this.popupExpanded.set(false);
  }

  protected getPopupPosition(): void {
    const safeSpacing: number = 12;
    const popupHeight: number = this.popupHeight() + 2;
    const windowHeight = window.innerHeight;
    const comboboxRect = this.combobox()?.element.getBoundingClientRect();
    if ((comboboxRect?.bottom ?? 0) <= windowHeight/2) {
      this.menuPosition.set('bottom');
      if (popupHeight > (windowHeight - (comboboxRect?.bottom ?? 0))) {
        this.popupHeight.set(windowHeight - (comboboxRect?.bottom ?? 0) - safeSpacing);
      } else {
        this.popupHeight.set(this.defaultHeight);
      }
    } else {
      this.menuPosition.set('top');
      if (popupHeight > (comboboxRect?.top ?? 0)) {
        this.popupHeight.set((comboboxRect?.top ?? 0) - safeSpacing);
      } else {
        this.popupHeight.set(this.defaultHeight);
      }
    }
  }

  open(): void {
    this.getPopupPosition();
    this.popupExpanded.update(value => !value);
  }

  selectAll(): void {
    this.selectedValues.set(this.options().map((option) => option.value));
    this.close();
  }
}
