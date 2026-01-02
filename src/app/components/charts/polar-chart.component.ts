import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-polar-chart',
  template: `<canvas #polarChart></canvas>`,
  standalone: true
})
export class PolarChartComponent implements AfterViewInit {
  @ViewChild('polarChart') polarChart!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    new Chart(this.polarChart.nativeElement, {
      type: 'polarArea',
      data: {
        labels: ['North Region', 'South Region', 'East Region', 'West Region', 'Central Region'],
        datasets: [{
          data: [42000, 38000, 35000, 28000, 45000],
          backgroundColor: [
            '#FF6384',
            '#4BC0C0',
            '#FFCE56',
            '#E7E9ED',
            '#36A2EB'
          ]
        }]
      },
      options: {
        responsive: true
      }
    });
  }
}