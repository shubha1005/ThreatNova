import { uploadPcap } from "../api/pcapApi";

// export default function PcapUpload({ onSuccess }) {
//   const handleUpload = async () => {
//     const input = document.getElementById("pcap-file");
//     const file = input.files[0];

//     if (!file) {
//       alert("Select a PCAP file");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       await uploadPcap(formData);
//       input.value = "";
//       onSuccess();
//     } catch (err) {
//       alert(err.response?.data?.error || "Upload failed");
//     }
//   };

//   return (
//     <div>
//       <input id="pcap-file" type="file" accept=".pcap,.pcapng" />
//       <button onClick={handleUpload}>Upload</button>
//     </div>
//   );
// }

export default function PcapUpload({ onSuccess }) {
  const handleUpload = async () => {
    const input = document.getElementById("pcap-file");
    const file = input.files[0];

    if (!file) {
      alert("Select a PCAP file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      await uploadPcap(formData);
      input.value = "";
      onSuccess();
    } catch {
      alert("Upload failed");
    }
  };

  return (
    <>
      <h3>Upload PCAP</h3>
      <input id="pcap-file" type="file" accept=".pcap,.pcapng" />
      <br /><br />
      <button onClick={handleUpload}>Upload</button>
    </>
  );
}
