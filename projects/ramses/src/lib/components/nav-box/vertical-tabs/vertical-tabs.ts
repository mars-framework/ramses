import { Component, input } from '@angular/core';
import { TabsPrimitive } from '../tabs-primitive/tabs-primitive';

@Component({
  imports: [],
  selector: 'm-vertical-tabs',
  styleUrl: './vertical-tabs.scss',
  templateUrl: './vertical-tabs.html',
})
export class VerticalTabs extends TabsPrimitive {
  // Input
  boxMaxHeight = input<string|undefined>(undefined);
}
