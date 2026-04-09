import { Component, OnInit } from '@angular/core';
import { ProfileService } from '../../services/profile/profile.service';
import { OrderService } from '../../services/order/order.service';
import { ProductService } from '../../services/product/product.service';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [BaseChartDirective],
  providers: [ProfileService, OrderService],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.css',
})
export class OverviewComponent implements OnInit {
  users: any[] = [];
  labels: string[] = [];
  data: number[] = [];
  orders: any[] = [];
  products: any[] = [];
  constructor(
    private profileService: ProfileService,
    private orderService: OrderService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.getUsersCharts();
    this.getChartsMyOrders();
    this.getChartsProducts();
  }

  // user overview
  UserChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false, // Allow the chart to adjust its aspect ratio
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Date',
          color: '#4B5563', // Customize axis title color
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'User Count',
          color: '#4B5563', // Customize axis title color
        },
      },
    },
  };

  UserChartData: ChartData<'line'> = {
    labels: this.labels,
    datasets: [
      {
        data: this.data,
        label: 'User Count',
        backgroundColor: 'rgba(75, 192, 192, 0.2)', // Set a transparent background color
        borderColor: 'rgba(75, 192, 192, 1)', // Set a solid border color
        pointBackgroundColor: 'rgba(75, 192, 192, 1)', // Set the background color of data points
        pointBorderColor: '#fff', // Set the border color of data points
        pointHoverBackgroundColor: '#fff', // Set the hover background color of data points
        pointHoverBorderColor: 'rgba(75, 192, 192, 1)', // Set the hover border color of data points
      },
    ],
  };

  getUsersCharts() {
    this.profileService.getUsersCharts().subscribe((data: any) => {
      this.users = data.data;
      this.labels = this.users.map((user) => user.date);
      this.data = this.users.map((user) => user.count);
      this.UserChartData = {
        labels: this.labels,
        datasets: [
          {
            data: this.data,
            label: 'User registered',
            backgroundColor: 'rgba(251, 191, 36, 0.2)', // 20% opacity
            borderColor: '#FBBF24',
            pointBackgroundColor: '#FBBF24',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#FBBF24',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
          },
        ],
      };
    });
  }

  // -------------------------------------------------------------------------
  // orders overview

  OrderChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          boxWidth: 12,
          padding: 20,
          font: {
            size: 14,
          },
        },
      },
    },
  };

  statusOrders = ['Pending', 'Accepted', 'Rejected'];
  countsOrders = [0, 0, 0];
  OrdersChartData: any = {
    labels: this.statusOrders,
    datasets: [
      {
        data: this.countsOrders,
        backgroundColor: ['#FBBF24', '#22C55E', '#EF4444'],
        borderColor: ['#FBBF24', '#22C55E', '#EF4444'],
        borderWidth: 1,
      },
    ],
  };

  getChartsMyOrders() {
    this.orderService.getChartsMyOrders().subscribe((data: any) => {
      this.orders = data;
      const pending = this.orders.find((o: any) => o.status === 'pending')?.count || 0;
      const accepted = this.orders.find((o: any) => o.status === 'accepted')?.count || 0;
      const rejected = this.orders.find((o: any) => o.status === 'rejected')?.count || 0;
      
      this.OrdersChartData = {
        labels: ['Pending', 'Accepted', 'Rejected'],
        datasets: [
          {
            data: [pending, accepted, rejected],
            backgroundColor: ['#FBBF24', '#22C55E', '#EF4444'],
            borderColor: ['#FBBF24', '#22C55E', '#EF4444'],
            borderWidth: 1,
          },
        ],
      };
    });
  }

  // -------------------------------------------------------------------------------------
  productChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    indexAxis: 'y',
  };

  // Extract counts and statuses from the data array
  countsProducts = this.products.map((item) => item.count);
  brandProducts = this.products.map((item) => item.brand);
  ProductsChartData = {
    labels: this.brandProducts, // Array of brand names
    datasets: [
      {
        data: this.countsProducts, // Array of counts
        label: 'Products',
        backgroundColor: ['#7047EE', '#0D6EFD', '#00BAFF', '#28AD9B'], // Colors for each segment
      },
    ],
  };

  getChartsProducts() {
    this.productService.getChartsProducts().subscribe((data: any) => {
      this.products = data;
      this.countsProducts = this.products.map((product) => product.count);
      this.brandProducts = this.products.map((product) => product.brand);
      this.ProductsChartData = {
        labels: this.brandProducts,
        datasets: [
          {
            data: this.countsProducts,
            label: 'Products',
            backgroundColor: [
              'rgba(112, 71, 238, 0.5)',
              'rgba(13, 110, 253, 0.5)',
              'rgba(0, 186, 255, 0.5)',
              'rgba(40, 173, 155, 0.5)',
            ],
          },
        ],
      };
    });
  }
}
