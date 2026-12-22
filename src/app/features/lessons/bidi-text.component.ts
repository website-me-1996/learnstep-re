import { ChangeDetectionStrategy, Component, input } from "@angular/core";

/** Keeps Arabic prose and inline code readable without allowing bidi reordering to leak across the boundary. */
@Component({
  selector: "learnstep-bidi",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="bidi-text" dir="auto">{{ text() }}</span>`,
  styles: [":host{display:contents}.bidi-text{unicode-bidi:plaintext;white-space:pre-wrap;overflow-wrap:anywhere}"]
})
export class BidiTextComponent {
  readonly text = input.required<string>();
}
