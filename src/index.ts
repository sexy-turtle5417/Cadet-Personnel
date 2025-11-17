import {
  ArcElement,
  CategoryScale,
  Chart,
  Colors,
  DoughnutController,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import { attendanceData } from "./attendanceData";
import { DoughnutChartBuilder } from "./components/doughnut-chart-builder";
import { LineChartBuilder } from "./components/line-chart-builder";
import { TableRowBuilder } from "./components/table-row-builder";
import { courseData } from "./courseData";
import { data } from "./data";

Chart.register(
  LinearScale,
  LineController,
  CategoryScale,
  PointElement,
  LineElement,
  DoughnutController,
  ArcElement,
  Colors,
  Tooltip,
  Legend,
  Title
);

const tableBody = document.getElementById("table-body");

data.forEach((cadet, index) => {
  const row = new TableRowBuilder()
    .headerText(`${index + 1}`)
    .name(cadet.name)
    .course(cadet.course)
    .hoursAttended(cadet.hoursAttended)
    .avatarSource(cadet.imageSource)
    .build();
  tableBody?.appendChild(row);
});

const lineChartContainer = document.querySelector(
  "#lineChartContainer"
) as HTMLDivElement;

const lineChart = new LineChartBuilder(attendanceData).build();
lineChartContainer.appendChild(lineChart);

const doughnutChartContainer = document.querySelector(
  "#doughnutChartContainer"
) as HTMLDivElement;

const doughnutChart = new DoughnutChartBuilder(courseData).build();
doughnutChartContainer.appendChild(doughnutChart);

console.log(lineChartContainer);
