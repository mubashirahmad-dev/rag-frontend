import { Component, computed, inject, signal } from '@angular/core';
import { injectUploadDocumentEndpoint } from '../../../api/chat.mutation';
import {
	MatCard,
	MatCardHeader,
	MatCardTitle,
	MatCardSubtitle,
	MatCardContent,
	MatCardActions,
} from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
	selector: 'app-upload-document',
	imports: [
		MatCard,
		MatCardHeader,
		MatCardTitle,
		MatCardSubtitle,
		MatCardContent,
		MatFormField,
		MatLabel,
		MatInput,
		MatCardActions,
		MatIcon,
		MatProgressSpinnerModule,
	],
	templateUrl: './upload-document.html',
	styleUrl: './upload-document.scss',
})
export class UploadDocument {
	protected readonly category = signal('');
	protected readonly selectedFile = signal<File | null>(null);
	private readonly snackBar = inject(MatSnackBar);
	private readonly uploadMutation = injectUploadDocumentEndpoint();

	protected fileChanged(event: Event) {
		const input = event.target as HTMLInputElement;
		this.selectedFile.set(input.files?.[0] ?? null);
	}

	protected upload() {
		const file = this.selectedFile();

		if (!file) {
			return;
		}

		this.uploadMutation.mutate(
			{
				body: {
					file,
					category: this.category(),
				},
			},
			{
				onSuccess: () => {
					this.selectedFile.set(null);
					this.category.set('');

					this.snackBar.open('Document uploaded successfully.', 'Close', {
						duration: 3000,
					});
				},

				onError: () => {
					this.snackBar.open('Upload failed.', 'Close', {
						duration: 4000,
					});
				},
			}
		);
	}

	protected onCategoryChange(event: Event) {
		const input = event.target as HTMLInputElement;
		this.category.set(input.value);
	}

	protected readonly isUploading = computed(() => this.uploadMutation.isPending());
}
