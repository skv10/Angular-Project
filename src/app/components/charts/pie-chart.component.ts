import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-pie-chart',
  template: `<canvas #pieChart></canvas>`,
  standalone: true
})
export class PieChartComponent implements AfterViewInit {
  @ViewChild('pieChart') pieChart!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    new Chart(this.pieChart.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Online Sales', 'In-Store Sales', 'Phone Orders'],
        datasets: [{
          data: [65000, 35000, 12000],
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56'
          ]
        }]
      },
      options: {
        responsive: true
      }
    });
  }
}