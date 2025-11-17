import { Chart } from "chart.js";
import { ComponentBuilder } from "./component-builder";
import type { AttendanceData } from "../attendanceData";

export class LineChartBuilder extends ComponentBuilder {
  constructor(private attendanceData: AttendanceData[]) {
    super();
  }

  build(): HTMLElement {
    const canvas = document.createElement("canvas");
    new Chart(canvas, {
      type: "line",
      data: {
        labels: this.attendanceData.map((data) =>
          data.date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
          })
        ),
        datasets: [
          {
            label: "# of attendees",
            data: this.attendanceData.map((data) => data.attendees),
            borderWidth: 1,
          },
        ],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
    return canvas;
  }
}
