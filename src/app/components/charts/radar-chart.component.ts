import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-radar-chart',
  template: `<canvas #radarChart></canvas>`,
  standalone: true
})
export class RadarChartComponent implements AfterViewInit {
  @ViewChild('radarChart') radarChart!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    new Chart(this.radarChart.nativeElement, {
      type: 'radar',
      data: {
        labels: ['Customer Satisfaction', 'Sales Growth', 'Market Share', 'Profit Margin', 'Brand Recognition'],
        datasets: [{
          label: 'Sales Performance',
          data: [85, 78, 65, 72, 88],
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          borderColor: 'rgba(255, 99, 132, 1)',
          pointBackgroundColor: 'rgba(255, 99, 132, 1)'
        }]
      },
      options: {
        responsive: true,
        scales: {
          r: { beginAtZero: true, max: 100 }
        }
      }
    });
  }
}