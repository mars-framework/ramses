import { Component, input } from '@angular/core';
import { ToggleButton } from '../../toggle-button/toggle-button';

@Component({
  imports: [],
  selector: 'm-form-toggle',
  styleUrl: './form-toggle.scss',
  templateUrl: './form-toggle.html',
  host: {
    'class': 'm-row m-grow',
  }
})
export class FormToggle extends ToggleButton {
  // Inputs
  label = input<string>('Label');
  description = input<string|undefined>(undefined);
}
