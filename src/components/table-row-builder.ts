import { ComponentBuilder } from "./component-builder";

export class TableRowBuilder extends ComponentBuilder {
  private headerTextToSet: string = "";
  private nameToSet: string = "";
  private courseToSet: string = "";
  private hoursAttendedToSet: number = 0;
  private avatarSourceToSet: string = "";

  headerText(headerText: string): TableRowBuilder {
    this.headerTextToSet = headerText;
    return this;
  }

  avatarSource(avatarSource: string): TableRowBuilder {
    this.avatarSourceToSet = avatarSource;
    return this;
  }

  name(name: string): TableRowBuilder {
    this.nameToSet = name;
    return this;
  }

  course(course: string): TableRowBuilder {
    this.courseToSet = course;
    return this;
  }

  hoursAttended(hoursAttended: number): TableRowBuilder {
    this.hoursAttendedToSet = hoursAttended;
    return this;
  }

  getHeaderText(): string {
    return this.headerTextToSet;
  }

  getName(): string {
    return this.nameToSet;
  }

  getCourse(): string {
    return this.courseToSet;
  }

  getHoursAttended(): number {
    return this.hoursAttendedToSet;
  }

  getAvatarSource(): string {
    return this.avatarSourceToSet;
  }

  private buildTableData(): HTMLElement {
    const tableData = document.createElement("td");
    return tableData;
  }

  private buildAvatarContainer(): HTMLElement {
    const avatarContainer = document.createElement("div");
    avatarContainer.classList.add("avatar");

    const div = document.createElement("div");
    div.classList.add("mask");
    div.classList.add("mask-squircle");
    div.classList.add("h-12");
    div.classList.add("w-12");

    const image = document.createElement("img");
    image.src = this.getAvatarSource();

    div.appendChild(image);
    avatarContainer.appendChild(div);

    return avatarContainer;
  }

  private buildTableHeader(): HTMLElement {
    const tableHeader = document.createElement("th");
    tableHeader.innerText = this.getHeaderText();
    return tableHeader;
  }

  private buildNameCourseComponent(): HTMLElement {
    const div = document.createElement("div");

    const nameDiv = document.createElement("div");
    nameDiv.classList.add("font-bold");
    nameDiv.classList.add("link");
    nameDiv.classList.add("link-info");

    const courseDiv = document.createElement("div");
    courseDiv.classList.add("text-sm");
    courseDiv.classList.add("opacity-50");

    nameDiv.innerText = this.getName();
    courseDiv.innerText = this.getCourse();

    div.append(nameDiv, courseDiv);
    return div;
  }

  private buildNameContainer(): HTMLElement {
    const div = document.createElement("div");
    div.classList.add("flex");
    div.classList.add("items-center");
    div.classList.add("gap-3");
    return div;
  }

  private buildHoursAttendedData(): HTMLElement {
    const tableData = document.createElement("td");
    tableData.innerText = this.getHoursAttended().toFixed(2);
    tableData.classList.add("font-bold");
    tableData.classList.add("text-right");

    if (this.getHoursAttended() > 48) tableData.classList.add("text-success");
    else if (this.getHoursAttended() == 48)
      tableData.classList.add("text-warning");
    else tableData.classList.add("text-error");

    return tableData;
  }

  private buildRemarksData(): HTMLElement {
    const tableData = document.createElement("td");
    tableData.classList.add("font-bold");

    if (this.getHoursAttended() > 48) {
      tableData.classList.add("text-success");
      tableData.innerText = "Ok";
    } else if (this.getHoursAttended() == 48) {
      tableData.classList.add("text-warning");
      tableData.innerText = "Warning for Drop";
    } else {
      tableData.classList.add("text-error");
      tableData.innerText = "Candidate for Drop";
    }

    return tableData;
  }

  build(): HTMLElement {
    const row = document.createElement("tr");

    const tableHeader = this.buildTableHeader();
    const nameData = this.buildTableData();
    const hoursAttendedData = this.buildHoursAttendedData();
    const remarksData = this.buildRemarksData();

    const nameContainer = this.buildNameContainer();

    nameContainer.appendChild(this.buildAvatarContainer());
    nameContainer.appendChild(this.buildNameCourseComponent());

    nameData.appendChild(nameContainer);

    row.append(tableHeader, nameData, hoursAttendedData, remarksData);
    return row;
  }
}
