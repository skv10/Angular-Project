import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-scatter-chart',
  template: `<canvas #scatterChart></canvas>`,
  standalone: true
})
export class ScatterChartComponent implements AfterViewInit {
  @ViewChild('scatterChart') scatterChart!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    new Chart(this.scatterChart.nativeElement, {
      type: 'scatter',
      data: {
        datasets: [{
          label: 'Sales vs Marketing Spend',
          data: [
            { x: 5000, y: 25000 },
            { x: 8000, y: 42000 },
            { x: 12000, y: 58000 },
            { x: 15000, y: 75000 },
            { x: 18000, y: 85000 }
          ],
          backgroundColor: 'rgb(255, 99, 132)'
        }]
      },
      options: {
        responsive: true,
        scales: {
          x: { 
            type: 'linear', 
            position: 'bottom',
            title: { display: true, text: 'Marketing Spend ($)' }
          },
          y: { 
            beginAtZero: true,
            title: { display: true, text: 'Sales Revenue ($)' }
          }
        }
      }
    });
  }
}