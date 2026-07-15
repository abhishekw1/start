import { Directive, Input, OnChanges, SimpleChanges, ElementRef } from '@angular/core'

@Directive({
    selector: '[appHighlight]',
    standalone: true
})
export class AttributeDirective implements OnChanges {
    @Input() highlightText = '';
    @Input() highlightColour = '';
    originalHTML = "";

    constructor(private el: ElementRef) { }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['highlightText']?.firstChange) {
            this.originalHTML = this.el.nativeElement.innerHTML;
            return;
        }
        const { currentValue } = changes['highlightText'];
        if (currentValue) {
            const regExp = new RegExp(`(${currentValue})`, 'gi')
            this.el.nativeElement.innerHTML = this.originalHTML.replace(regExp, `<span style="background-color:${this.highlightColour}">\$1</span>`)
        } else {
            this.el.nativeElement.innerHTML = this.originalHTML;
        }
    }

}