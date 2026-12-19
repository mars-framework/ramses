import { Component, input } from '@angular/core';
import { TabsPrimitive } from '../tabs-primitive/tabs-primitive';
import { IPage } from '../../../types/interfaces';

@Component({
  imports: [],
  selector: 'm-tabs',
  styleUrl: './tabs.scss',
  templateUrl: './tabs.html',
})
export class Tabs extends TabsPrimitive {
  // Input
  enableScrollBox = input<boolean>(false);
}
