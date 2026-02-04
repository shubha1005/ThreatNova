
// import { useEffect, useState } from "react";
// import { getPcaps, deletePcap } from "../api/pcapApi";

// export default function PcapTable({ refresh }) {
//   const [pcaps, setPcaps] = useState([]);

//   useEffect(() => {
//     getPcaps().then(res => setPcaps(res.data.pcaps));
//   }, [refresh]);

//   const remove = async (id) => {
//     await deletePcap(id);
//     setPcaps(pcaps.filter(p => p.pcap_id !== id));
//   };

//   return (
//     <table>
//       <thead>
//         <tr>
//           <th>Name</th>
//           <th>Size (KB)</th>
//           <th>Action</th>
//         </tr>
//       </thead>
//       <tbody>
//         {pcaps.map(p => (
//           <tr key={p.pcap_id}>
//             <td>{p.filename}</td>
//             <td>{p.size_kb}</td>
//             <td>
//               <button className="danger" onClick={() => remove(p.pcap_id)}>
//                 Delete
//               </button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

import { useEffect, useState } from "react";
import { getPcaps, deletePcap } from "../api/pcapApi";
import { useNavigate } from "react-router-dom";

export default function PcapTable({ refresh }) {
  const [pcaps, setPcaps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getPcaps().then((res) => {
      setPcaps(res.data.pcaps);
    });
  }, [refresh]);

  const remove = async (id) => {
    await deletePcap(id);
    setPcaps((prev) => prev.filter((p) => p.pcap_id !== id));
  };

  return (
    <table className="pcap-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Size (KB)</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {pcaps.map((pcap) => (
          <tr key={pcap.pcap_id}>
            <td>{pcap.filename}</td>
            <td>{pcap.size_kb}</td>

            <td className="flex gap-2">
              {/* ✅ Analyze → open new page */}
              <button
                className="analyze-btn"
                onClick={() => navigate(`/analyze/${pcap.pcap_id}`)}
              >
                Analyze
              </button>

              {/* ✅ Delete → remove PCAP */}
              <button
                className="delete-btn"
                onClick={() => remove(pcap.pcap_id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
