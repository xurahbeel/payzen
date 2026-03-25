export function dateFormat(date: string): string {
    const objDate = new Date(date); 

    const formattedDate = objDate.toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
    });
    return formattedDate;
}

export function numberWithCommas(x: string) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const icons = [
    "bi bi-table",
    "bi bi-file-bar-graph-fill",
    "bi bi-wrench-adjustable",
    "bi bi-sliders",
    "bi bi-person-fill-gear",
  ];