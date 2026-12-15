import { Component, input, output } from '@angular/core';
import { IPage } from '../../types/interfaces';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  imports: [
    NgTemplateOutlet
  ],
  selector: 'm-breadcrumbs',
  styleUrl: './breadcrumbs.scss',
  templateUrl: './breadcrumbs.html',
})
export class Breadcrumbs {
  // Input
  pages = input.required<IPage[]>();

  // Output
  changePage = output<string>();
}
