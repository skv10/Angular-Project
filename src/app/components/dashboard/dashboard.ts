import { Component } from '@angular/core';
import { LineChartComponent } from '../charts/line-chart.component';
import { BarChartComponent } from '../charts/bar-chart.component';
import { PieChartComponent } from '../charts/pie-chart.component';
import { DoughnutChartComponent } from '../charts/doughnut-chart.component';
import { BubbleChartComponent } from '../charts/bubble-chart.component';
import { PolarChartComponent } from '../charts/polar-chart.component';
import { RadarChartComponent } from '../charts/radar-chart.component';
import { ScatterChartComponent } from '../charts/scatter-chart.component';

@Component({
  selector: 'app-dashboard',
  imports: [LineChartComponent, BarChartComponent, PieChartComponent, DoughnutChartComponent, BubbleChartComponent, PolarChartComponent, RadarChartComponent, ScatterChartComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

}
