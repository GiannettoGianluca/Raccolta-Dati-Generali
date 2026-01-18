const formatEuro = (value: string | number) => {
    if (!value || isNaN(Number(value))) return '0';
    return Number(value).toLocaleString('it-IT');
};

const exportToWord = async (data: any) => {
    const today = new Date().toLocaleDateString('it-IT');
    const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset="utf-8"></head>
    <body style="font-family:Arial">
        <h1 style="color:#C8102E">GENERALI ITALIA - LECCE MAZZINI</h1>
        <hr>
        <h2>Modulo Raccolta Dati: ${data.fullName}</h2>
        <p>Data: ${today}</p>
        <p>Reddito Lordo: € ${formatEuro(data.annualIncome)}</p>
        <p>Note: ${data.notes || '-'}</p>
    </body>
    </html>`;

    const blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Modulo_${data.fullName || 'Cliente'}.doc`;
    link.click();
};

(window as any).exportToWord = exportToWord;
export { exportToWord };