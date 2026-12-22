import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";

export type LessonStatus = "idle" | "retry" | "success";
export type LessonStepKind = "reading" | "practice" | "quiz";

@Component({
  selector: "learnstep-lesson-status-banner",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="status-banner" [attr.data-status]="status()" aria-live="polite">
      <div class="status-heading">
        <span class="step-kind" [attr.data-kind]="kind()">{{ kindLabel() }}</span>
        <strong>{{ stepLabel() }}</strong>
      </div>
      @if (status() === 'success') {
        <p class="status-copy"><span aria-hidden="true">🟢</span> {{ successText() }}</p>
      } @else if (status() === 'retry') {
        <p class="status-copy"><span aria-hidden="true">🟠</span> {{ retryText() }}</p>
      } @else {
        <p class="status-copy"><span aria-hidden="true">⚪</span> {{ idleText() }}</p>
      }
      @if (steps().length > 1) {
        <ol class="stepper" [attr.aria-label]="stepLabel()">
          @for (item of steps(); track item; let i = $index) {
            <li [class.current]="i === current()" [class.done]="i < current()" [attr.aria-current]="i === current() ? 'step' : null">
              <span aria-hidden="true">{{ i < current() ? '✓' : i + 1 }}</span>
              <span>{{ item }}</span>
            </li>
          }
        </ol>
      }
    </section>
  `,
  styles: [`
    :host{display:block}.status-banner{border:1px solid var(--app-line,#d7e2dc);border-radius:.8rem;padding:.7rem .85rem;margin-block:.7rem;background:var(--app-surface,#fff)}
    .status-banner[data-status=retry]{border-color:#e5b56b;background:#fff9ed}.status-banner[data-status=success]{border-color:#77b88d;background:#effaf2}
    .status-heading{display:flex;gap:.55rem;align-items:center;flex-wrap:wrap}.step-kind{border-radius:999px;padding:.15rem .55rem;background:#edf2f7;color:#35516b;font-size:.88em}.step-kind[data-kind=practice]{background:#e7f5ec;color:#176745}.step-kind[data-kind=quiz]{background:#f4ecff;color:#5d3b8e}.status-copy{margin:.4rem 0 0}.stepper{display:flex;gap:.35rem;list-style:none;padding:0;margin:.7rem 0 0;overflow:auto}.stepper li{display:flex;align-items:center;gap:.25rem;color:var(--app-muted,#64748b);font-size:.85em;white-space:nowrap}.stepper li span:first-child{display:grid;place-items:center;width:1.45rem;height:1.45rem;border-radius:50%;background:#edf0f2}.stepper li.current{color:var(--app-accent,#176745);font-weight:700}.stepper li.current span:first-child{background:var(--app-accent,#176745);color:#fff}.stepper li.done span:first-child{background:#d8f0df;color:#176745}
  `]
})
export class LessonStatusBannerComponent {
  readonly steps = input<readonly string[]>([]);
  readonly current = input(0);
  readonly kind = input<LessonStepKind>("practice");
  readonly status = input<LessonStatus>("idle");
  readonly idleText = input("راجع المطلوب ثم نفّذ التعديل وتحقق من النتيجة.");
  readonly retryText = input("تحتاج الخطوة إلى تعديل؛ راجع السطر أو السبب المحدد أعلاه.");
  readonly successText = input("اجتزت هذه الخطوة بنجاح. انتقل إلى الخطوة التالية.");
  readonly kindLabel = computed(() => ({ reading: "قراءة وملاحظة", practice: "تطبيق عملي", quiz: "سؤال تحقّق" }[this.kind()]));
  readonly stepLabel = computed(() => `الخطوة ${this.current() + 1} من ${Math.max(this.steps().length, 1)}`);
}
