import { Directive, ElementRef, HostListener, inject, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appTrim]',
})
export class Trim {
  private input = inject(ElementRef<HTMLInputElement>);
  private ngControl = inject(NgControl, { optional: true });

  @HostListener('keyup')
  onBlur() {
    let inputEle = this.input.nativeElement,
      inputAfterTrim = inputEle.value.trim();

    inputEle.value = inputAfterTrim;

    this.ngControl?.control?.setValue(inputAfterTrim);

  }
}
