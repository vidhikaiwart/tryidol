import { useState } from "react";
import FileUploader from "./components/FileUploader";
import Viewer from "./components/Viewer.jsx";
import './App.css'
function App() {
  const [file, setFile] = useState(null);

  return (
    <>
     <h2>💻 Development Task – Offline Document Viewer</h2>
      <FileUploader onFileSelect={setFile} />
      {file && <Viewer file={file} />}
    </>
  );
}

export default App;


// import FileUpload from './components/FileUploader.jsx'




// function App() {

//   return (
//     <>
//       <h2>💻 Development Task – Offline Document Viewer</h2>
//       <FileUpload />
//     </>
//   )
// }

// export default App
