import { Component, computed, input } from '@angular/core';
import { ModalPrimitive } from '../../modal-primitive/modal-primitive';
import { Popup } from '../../popup/popup';

export type TSidePanelAlignment = 'left'|'right';

@Component({
  imports: [
    Popup
  ],
  selector: 'm-side-panel',
  styleUrl: './side-panel.scss',
  templateUrl: './side-panel.html',
})
export class SidePanel extends ModalPrimitive {
  // Inputs
  size = input<number>(20);
  alignment = input<TSidePanelAlignment>('right');
  disableOverlay = input<boolean>(false);

  // Internal work
  openAnimationName = computed<string>(() => "m-anim-from-" + this.alignment());
  closeAnimationName = computed<string>(() => "m-anim-to-" + this.alignment());
}
