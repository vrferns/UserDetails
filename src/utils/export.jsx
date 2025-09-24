import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


// Convert users to plain array
const formatData = (rows) =>
    rows.map((u) => [u.id, u.name, u.email, u.status]);

// ✅ Export to CSV
export const exportToCSV = (rows, filename = "data.csv") => {
    const worksheet = XLSX.utils.aoa_to_sheet([
        ["ID", "Name", "Email", "Status"],
        ...formatData(rows),
    ]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, filename);
};

// ✅ Export to Excel
export const exportToExcel = (rows, filename = "data.xlsx") => {
    const worksheet = XLSX.utils.aoa_to_sheet([
        ["ID", "Name", "Email", "Status"],
        ...formatData(rows),
    ]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, filename);
};

// ✅ Export to PDF
export const exportToPDF = (rows, filename = "data.pdf") => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("User Data", 14, 15);

    autoTable(doc, {
        head: [["ID", "Name", "Email", "Status"]],
        body: formatData(rows),
        startY: 25,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [41, 128, 185] }, // nice blue header
    });

    doc.save(filename);
};