import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product/product.service';
import { Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-edit-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, LoadingSpinnerComponent],
  templateUrl: './product-edit-form.component.html',
  styles: ``
})
export class ProductEditFormComponent {

  product: any = {};
  imagesUrl: any;
  selectedFiles: File[] = [];
  isLoading = false;

  constructor(private productService: ProductService, @Inject(MAT_DIALOG_DATA) public data: any, public dialog: MatDialog, private dialogRef: MatDialogRef<ProductEditFormComponent>) {
    this.product = data.product;
    this.productForm.patchValue({
      name: data.product.name,
      price: data.product.price,
      desc: data.product.desc,
      stock: data.product.stock,
      brand: data.product.brand,
      category: data.product.category,
      size: data.product.size || [],
      colors: data.product.colors || [],
      externalLink: data.product.externalLink || ''
    });
    this.imagesUrl = data.product.images;
  }

  productForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    price: new FormControl(0, [Validators.required, Validators.min(0)]),
    desc: new FormControl('', [Validators.required]),
    stock: new FormControl('', [Validators.required, Validators.pattern("^[0-9]*$")]),
    images: new FormControl([]),
    brand: new FormControl('', [Validators.required]),
    category: new FormControl('', [Validators.required]),
    size: new FormControl([]),
    colors: new FormControl([]),
    externalLink: new FormControl(''),
  });

  ngOnInit(): void {
  }

  removeImage(image: any) {
    this.imagesUrl = this.imagesUrl.filter((img: any) => img != image);
    this.productForm.value.images = this.imagesUrl;
    console.log(this.productForm.value.images);
  }

  onFileChange(event: any) {
    const files = event.target.files;
    this.selectedFiles = Array.from(files);
  }

  saveProduct() {
    if (this.productForm.invalid) {
      Swal.fire('Error', 'Please fill all required fields', 'error');
      return;
    }

    this.isLoading = true;
    const formValue = this.productForm.value;
    const productData = {
      name: formValue.name,
      price: Number(formValue.price),
      desc: formValue.desc,
      stock: Number(formValue.stock),
      brand: formValue.brand,
      category: formValue.category,
      size: formValue.size,
      colors: formValue.colors,
      externalLink: formValue.externalLink || ''
    };

    this.productService.updateProduct(this.product._id, productData).subscribe({
      next: (response) => {
        this.isLoading = false;
        Swal.fire('Success', 'Product updated successfully', 'success').then(() => {
          this.dialogRef.close(true);
        });
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Server error:', error);
        Swal.fire('Error', error.error?.message || 'Failed to update product', 'error');
      }
    });
  }

  uploadFiles() {
    this.isLoading = true;
    const formData = new FormData();

    // Append each selected file to the FormData object
    this.selectedFiles.forEach((file, index) => {
      formData.append('images', file);
    });
    formData.append(`productId`, this.product._id);

    // Send the FormData to the server using HttpClient
    this.productService.uploadProductImage(formData).subscribe({
      next: res => {
        this.dialog.closeAll();
        this.isLoading = false;
      },
      error: error => console.log(error)

    })
  }

}
