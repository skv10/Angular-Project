import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-bubble-chart',
  template: `<canvas #bubbleChart></canvas>`,
  standalone: true
})
export class BubbleChartComponent implements AfterViewInit {
  @ViewChild('bubbleChart') bubbleChart!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    new Chart(this.bubbleChart.nativeElement, {
      type: 'bubble',
      data: {
        datasets: [{
          label: 'Product Sales',
          data: [
            { x: 25000, y: 150, r: 15 }, // Sales vs Units vs Profit Margin
            { x: 40000, y: 200, r: 10 },
            { x: 35000, y: 180, r: 20 },
            { x: 50000, y: 220, r: 25 }
          ],
          backgroundColor: 'rgba(255, 99, 132, 0.6)'
        }]
      },
      options: {
        responsive: true,
        scales: {
          x: { 
            beginAtZero: true,
            title: { display: true, text: 'Sales Revenue ($)' }
          },
          y: { 
            beginAtZero: true,
            title: { display: true, text: 'Units Sold' }
          }
        }
      }
    });
  }
}