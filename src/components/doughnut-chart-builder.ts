import { Chart } from "chart.js";
import { ComponentBuilder } from "./component-builder";
import type { CourseData } from "../courseData";

export class DoughnutChartBuilder extends ComponentBuilder {
  constructor(private data: CourseData[]) {
    super();
  }

  build(): HTMLElement {
    const canvas = document.createElement("canvas");
    new Chart(canvas, {
      type: "doughnut",
      data: {
        labels: this.data.map((data) => data.course),
        datasets: [
          {
            label: "Count",
            data: this.data.map((data) => data.count),
            borderWidth: 1,
          },
        ],
      },
    });
    return canvas;
  }
}
