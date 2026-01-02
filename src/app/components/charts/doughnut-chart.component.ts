import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-doughnut-chart',
  template: `<canvas #doughnutChart></canvas>`,
  standalone: true
})
export class DoughnutChartComponent implements AfterViewInit {
  @ViewChild('doughnutChart') doughnutChart!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    new Chart(this.doughnutChart.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Q1 Sales', 'Q2 Sales', 'Q3 Sales', 'Q4 Sales'],
        datasets: [{
          data: [85000, 92000, 78000, 105000],
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0'
          ]
        }]
      },
      options: {
        responsive: true
      }
    });
  }
}