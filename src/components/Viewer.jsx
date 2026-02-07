const Viewer = ({ file }) => {
  const fileName = file.name;
  const fileType = fileName.split(".").pop();

  return (
    <div className="viewerWindow">
      <div className="fileName">{fileName}</div>
      {fileType === "pdf" && (
        <iframe src={URL.createObjectURL(file)} className="pdfFrame" />
      )}
      {fileType === "docx" && (
        <div className="textPreview">Word document preview would go here.</div>
      )}
      {fileType === "xlsx" || fileType === "xls" ? (
        <table className="excelTable">
          <tbody>
            <tr>
              <td>Sample Data</td>
              <td>More Sample Data</td>
            </tr>
          </tbody>
        </table>
      ) : null}
    </div>
  );
};

export default Viewer;