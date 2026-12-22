import { Component, input, model } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';
import { NgTemplateOutlet } from '@angular/common';

export type TToggleButtonTextAlignment = 'left' | 'right';

@Component({
  imports: [
    NgTemplateOutlet
  ],
  selector: 'm-toggle-button',
  styleUrl: './toggle-button.scss',
  templateUrl: './toggle-button.html',
  host: {
    'class': 'm-row',
  }
})
export class ToggleButton implements FormCheckboxControl {
  // Inputs
  disabled = input<boolean>(false);
  // Text
  activeText = input<string>('Oui');
  inactiveText = input<string>('Non');
  textAlignment = input<TToggleButtonTextAlignment>('left');
  textMinWidth = input<string>('3rem');

  // Model
  checked = model<boolean>(false);
}
