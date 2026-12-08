import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NzMessageService } from 'ng-zorro-antd/message';
import { timeout } from 'rxjs/operators';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private message = inject(NzMessageService);
  private cdr = inject(ChangeDetectorRef);

  isSubmitting = false;
  /** Set on the first submit attempt so empty required fields show their invalid state. */
  submitAttempted = false;

  contactForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required]]
  });

  /** aria-invalid value for a field: only after the visitor edited it or tried to submit. */
  isInvalid(field: 'name' | 'email' | 'message'): boolean | null {
    const control = this.contactForm.controls[field];
    return control.invalid && (control.dirty || control.touched || this.submitAttempted) ? true : null;
  }

  submitForm(): void {
    if (this.isSubmitting) return; // no double submit (e.g. Enter pressed twice)
    this.submitAttempted = true;
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      const formData = {
        ...this.contactForm.value,
        subject: `New Portfolio Message from ${this.contactForm.value.name}`
      };

      this.http.post('https://formsubmit.co/ajax/nirmaltrejilal@gmail.com', formData)
        .pipe(timeout(15000)) // offline / hung request: fail cleanly instead of spinning forever
        .subscribe({
          next: () => {
            this.message.success('Message sent. Nirmal will get back to you soon.', {
              nzDuration: 5000
            });

            // Sync user data to Crisp session
            if (typeof window !== 'undefined' && (window as any).$crisp) {
              try {
                (window as any).$crisp.push(["set", "user:email", [formData.email]]);
                (window as any).$crisp.push(["set", "user:nickname", [formData.name]]);
              } catch (e) {
                console.error('Crisp session profiling error:', e);
              }
            }

            this.contactForm.reset();
            this.submitAttempted = false;
            this.isSubmitting = false;
            this.cdr.markForCheck();
          },
          error: () => {
            this.message.error("Your message didn't send. Email nirmaltrejilal@gmail.com or message +91 81380 55705 on WhatsApp instead.");
            this.isSubmitting = false;
            this.cdr.markForCheck();
          }
        });
    } else {
      Object.values(this.contactForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
      this.message.error('Fill in your name, a valid email address and a message.');
      // Move the cursor to the first field that needs fixing
      setTimeout(() => (document.querySelector('.contact-form [aria-invalid="true"]') as HTMLElement | null)?.focus());
    }
  }
}

