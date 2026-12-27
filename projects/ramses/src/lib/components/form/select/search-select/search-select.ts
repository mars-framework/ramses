import {
  afterRenderEffect,
  Component,
  computed,
  effect,
  input,
  model,
  OnChanges,
  signal, SimpleChanges,
  untracked
} from '@angular/core';
import { Select, ISelectOption } from '../select/select';
import { debounce, disabled, form, FormField } from '@angular/forms/signals';
import { Combobox, ComboboxPopup, ComboboxWidget } from '@angular/aria/combobox';
import { CdkConnectedOverlay } from '@angular/cdk/overlay';
import { Listbox, Option } from '@angular/aria/listbox';
import { AccordPipe } from '../../../../pipes/accord-pipe';

@Component({
  imports: [
    FormField,
    Combobox,
    CdkConnectedOverlay,
    ComboboxPopup,
    ComboboxWidget,
    Listbox,
    Option,
    AccordPipe
  ],
  selector: 'm-search-select',
  styleUrl: './search-select.scss',
  templateUrl: './search-select.html',
})
export class SearchSelect extends Select implements OnChanges {
  // Input
  disableInternalFilter = input<boolean>(false);
  isLoading = input<boolean>(false);

  // Model
  query = model<string>("");

  // Internal work
  querySplit = computed<string[]>(() =>
    this.query()
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/[\s-_/><\\.]/g, " ")
      .split(" ")
  );
  filteredOptions = computed<ISelectOption[]>(() => {
    if (this.disableInternalFilter()) {
      return this.options();
    } else {
      return this.options().filter(option => {
        const optLabel: string = option.label
          .toLowerCase()
          .normalize("NFD")
          .replace(/\p{Diacritic}/gu, "");

        let index: number = 0;
        let matched: boolean = false;
        while (!matched && index < this.querySplit().length) {
          if (optLabel.includes(this.querySplit()[index])) {
            matched = true;
          }
          index++;
        }

        return matched;
      });
    }
  });

  internalQuery = signal<string>("");
  queryForm = form(this.internalQuery, (schema) => {
    debounce(schema, 200);
    disabled(schema, {when: () => this.disabled()});
  });

  constructor() {
    super();

    afterRenderEffect((): void => {
      if (!this.popupExpanded()) {
        const selected: string[] = this.selectedValues();
        if (selected.length > 0) {
          this.internalQuery.set(untracked(this.displayedValue));
        } else {
          this.internalQuery.set('');
        }
      }
    });

    effect((): void => {
      if (this.popupExpanded()) {
        this.query.set(this.internalQuery());
      }
    });
  }

  ngOnChanges(changes: SimpleChanges<SearchSelect>): void {
    if (changes.query?.currentValue && changes.query?.currentValue !== this.internalQuery()) {
      this.internalQuery.set(changes.query?.currentValue ?? "");
    }
  }

  override open(): void {
    this.getPopupPosition();
    this.popupExpanded.update(value => !value);
    this.internalQuery.set("");
  }

  selectionChange(newSelection: string[]): void {
    newSelection = super.addDefaultValueToSelection(newSelection);
    if (this.multiSelect()) {
      const results: string[] = this.selectedValues().filter(option =>
        !this.filteredOptions().some(item => item.value === option)
      );
      const selection: string[] = newSelection.filter(option =>
        this.filteredOptions().some(item => item.value === option)
      );
      selection.forEach(option => {
        if (newSelection.includes(option)) {
          results.push(option);
        }
      });
      this.selectedValues.set(results);
    } else {
      this.selectedValues.set(newSelection);
    }
  }
}
