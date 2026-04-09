import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order/order.service';
import { CommonModule } from '@angular/common';
import { Order } from '../../interfaces/order';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-orders-overview',
  standalone: true,
  imports: [CommonModule, MatPaginatorModule],
  providers: [OrderService],
  templateUrl: './orders-overview.component.html',
  styleUrl: './orders-overview.component.css',
})
export class OrdersOverviewComponent implements OnInit {
  pageOrders: Order[] = []; // Ensure allOrders is initialized as an array
  currentPage = 0;
  pageSize = 10;
  numberOfOrders = 0;
  numberOfPages = 0;
  visible = false;
  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (response: {
        orders: Order[];
        pagination: {
          currentPage: number;
          totalPages: number;
          totalOrders: number;
        };
      }) => {
        this.pageOrders = response.orders || [];
        this.numberOfPages = response.pagination?.totalPages || 0;
        this.numberOfOrders = response.pagination?.totalOrders || 0;
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }

  onPageChange(event: any): void {
    this.currentPage = event.pageIndex + 1;
    this.orderService.getOrders(this.currentPage, 10).subscribe({
      next: (response: {
        orders: Order[];
        pagination: {
          currentPage: number;
          totalPages: number;
          totalOrders: number;
        };
      }) => {
        this.pageOrders = response.orders;
        this.pageSize = response.orders.length;
        this.numberOfPages = response.pagination.totalPages;
        this.numberOfOrders = response.pagination.totalOrders;
        console.log(
          response.orders,
          'current page: ' + this.currentPage,
          'page size: ' + this.pageSize,
          'number of pages: ' + this.numberOfPages,
          'number of orders: ' + this.numberOfOrders
        );
      },
      error: (error) => {
        console.log('Error:', error);
      },
    });
  }

  getProductName(product: any): string {
    return product.name;
  }

  acceptOrder(order: Order): void {
    this.orderService.updateOrderStatus(order._id, 'accept').subscribe({
      next: (response) => {
        console.log('Order accepted:', response);
        this.loadOrders();
      },
      error: (error) => {
        console.log('Error:', error);
      },
    });
  }

  rejectOrder(order: Order): void {
    this.orderService.updateOrderStatus(order._id, 'reject').subscribe({
      next: (response) => {
        console.log('Order rejected:', response);
        this.loadOrders();
      },
      error: (error) => {
        console.log('Error:', error);
      },
    });
  }

  removeOrder(order: Order): void {
    Swal.fire({
      title: 'Delete Order',
      text: 'Are you sure you want to delete this order?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.orderService.deleteOrder(order._id).subscribe({
          next: (response) => {
            console.log('Order deleted:', response);
            this.loadOrders();
            Swal.fire('Deleted!', 'Order has been deleted.', 'success');
          },
          error: (error) => {
            console.log('Error:', error);
            Swal.fire('Error', 'Failed to delete order.', 'error');
          },
        });
      }
    });
  }
}
