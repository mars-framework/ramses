import { Component, input } from '@angular/core';
import { ModalPrimitive } from '../modal-primitive/modal-primitive';

@Component({
  imports: [],
  selector: 'm-popup',
  styleUrl: './popup.scss',
  templateUrl: './popup.html',
})
export class Popup extends ModalPrimitive {
  // Inputs
  minWidth = input<string>("");
  maxWidth = input<string|undefined>(undefined);
}
