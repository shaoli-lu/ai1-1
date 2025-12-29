document.addEventListener('DOMContentLoaded', () => {
  const pdfFile = 'Walnuts_Science_and_Health_Outcomes.pdf';
  const pdfViewer = document.getElementById('pdfViewer');
  const pdfDownload = document.getElementById('pdfDownload');
  const pdfTitle = document.getElementById('pdfTitle');
  const pdfOpenLink = document.getElementById('pdfOpenLink');

  if (pdfViewer) pdfViewer.setAttribute('data', pdfFile);
  if (pdfDownload) pdfDownload.setAttribute('href', pdfFile);
  if (pdfOpenLink) pdfOpenLink.setAttribute('href', pdfFile);
  if (pdfTitle) pdfTitle.textContent = pdfFile.replace(/[-_]/g, ' ');
});
