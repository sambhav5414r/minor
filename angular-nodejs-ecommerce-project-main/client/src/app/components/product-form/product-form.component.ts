import { Component, OnDestroy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product/product.service';
import { MatDialog } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, LoadingSpinnerComponent],
  templateUrl: './product-form.component.html',
  styles: ``
})
export class ProductFormComponent implements OnDestroy {
  selectedFiles: File[] = [];
  formData = new FormData();
  isLoading = false;
  private destroy$ = new Subject<void>();

  constructor(private productService: ProductService, public dialog: MatDialog) {}

  productForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    desc: new FormControl('', [Validators.required]),
    stock: new FormControl(0, [Validators.required, Validators.pattern("^[0-9]*$")]),
    images: new FormControl([], [Validators.required]),
    brand: new FormControl('', [Validators.required]),
    category: new FormControl('', [Validators.required]),
    size: new FormControl([]),
    colors: new FormControl([]),
    externalLink: new FormControl(''),
  });

  onFileChange(event: any) {
    const files = event.target.files;
    this.selectedFiles = Array.from(files);
    this.formData = new FormData();
    this.selectedFiles.forEach((file) => {
      this.formData.append('images', file);
    });
  }

  onSubmit() {
    if (this.productForm.invalid) {
      Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        text: 'Please fill all required fields correctly.',
        confirmButtonColor: '#4c1d95',
      });
      return;
    }

    this.isLoading = true;
    const product = { ...this.productForm.value };
    
    this.productService.createProduct(product)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          const productId = data.product?._id;
          if (productId && this.selectedFiles.length > 0) {
            const imageFormData = new FormData();
            imageFormData.append('productId', productId);
            this.selectedFiles.forEach((file) => {
              imageFormData.append('images', file);
            });
            
            this.productService.uploadProductImage(imageFormData)
              .pipe(takeUntil(this.destroy$))
              .subscribe({
                next: () => {
                  this.isLoading = false;
                  Swal.fire({
                    icon: 'success',
                    title: 'Success!',
                    text: 'Product created successfully.',
                    confirmButtonColor: '#4c1d95',
                  }).then(() => this.dialog.closeAll());
                },
                error: (error) => {
                  this.isLoading = false;
                  Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Product created but image upload failed.',
                    confirmButtonColor: '#4c1d95',
                  });
                },
              });
          } else {
            this.isLoading = false;
            this.dialog.closeAll();
          }
        },
        error: (error) => {
          this.isLoading = false;
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error.error?.message || 'Failed to create product.',
            confirmButtonColor: '#4c1d95',
          });
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
