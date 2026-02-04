export default function PacketTable({ packets = [], onSelectPacket }) {
  return (
    <div className="card">
      <h3>Packet Analyzer</h3>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Src</th>
            <th>Dst</th>
            <th>Protocol</th>
            <th>Len</th>
          </tr>
        </thead>

        <tbody>
          {packets.length === 0 ? (
            <tr>
              <td colSpan="5">No packets found</td>
            </tr>
          ) : (
            packets.map((pkt) => (
              <tr
                key={pkt.packet_no}
                onClick={() => onSelectPacket?.(pkt)}
                style={{ cursor: "pointer" }}
              >
                <td>{pkt.packet_no}</td>
                <td>{pkt.src_ip || "-"}</td>
                <td>{pkt.dst_ip || "-"}</td>
                <td>{pkt.protocol}</td>
                <td>{pkt.length}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}














// export default function PacketTable({ packets = [], onSelectPacket }) {
//   return (
//     <div className="card">
//       <h3>Packet Analyzer</h3>

//       <table>
//         <thead>
//           <tr>
//             <th>No</th>
//             <th>Src</th>
//             <th>Dst</th>
//             <th>Protocol</th>
//             <th>Len</th>
//           </tr>
//         </thead>

//         <tbody>
//           {packets.length === 0 ? (
//             <tr>
//               <td colSpan="5">No packets found</td>
//             </tr>
//           ) : (
//             packets.map((pkt) => (
//               <tr
//                 key={pkt.packet_no}
//                 onClick={() => onSelectPacket?.(pkt)}
//                 style={{ cursor: "pointer" }}
//               >
//                 <td>{pkt.packet_no}</td>
//                 <td>{pkt.src_ip || "-"}</td>
//                 <td>{pkt.dst_ip || "-"}</td>
//                 <td>{pkt.protocol}</td>
//                 <td>{pkt.length}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }







// export default function PacketTable({ packets, onSelectPacket }) {
//   return (
//     <div className="card">
//       <h3>Packet Analyzer</h3>

//       <table>
//         <thead>
//           <tr>
//             <th>No</th>
//             <th>Src</th>
//             <th>Dst</th>
//             <th>Protocol</th>
//             <th>Len</th>
//           </tr>
//         </thead>

//         <tbody>
//           {packets.length === 0 ? (
//             <tr>
//               <td colSpan="5">No packets found</td>
//             </tr>
//           ) : (
//             packets.map((pkt) => (
//               <tr
//                 key={pkt.packet_no}
//                 onClick={() => onSelectPacket(pkt)}
//                 style={{ cursor: "pointer" }}
//               >
//                 <td>{pkt.packet_no}</td>
//                 <td>{pkt.src_ip || "-"}</td>
//                 <td>{pkt.dst_ip || "-"}</td>
//                 <td>{pkt.protocol}</td>
//                 <td>{pkt.length}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }















// /* eslint-disable react-hooks/set-state-in-effect */
// import { useEffect, useState } from "react";
// import { getPackets } from "../api/pcapApi";

// export default function PacketTable({ pcapId, onSelectPacket }) {
//   const [packets, setPackets] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!pcapId) return;

//     setError(null);
//     setPackets(null); // reset when PCAP changes

//     getPackets(pcapId)
//       .then((res) => {
//         setPackets(res.data.packets || []);
//       })
//       .catch(() => {
//         setError("Failed to load packets");
//       });
//   }, [pcapId]);

//   // 🔹 Loading state
//   if (pcapId && packets === null) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p>Analyzing packets...</p>
//       </div>
//     );
//   }

//   // 🔹 Error state
//   if (error) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p style={{ color: "red" }}>{error}</p>
//       </div>
//     );
//   }

//   // 🔹 No PCAP selected (ONLY when truly none)
//   if (!pcapId) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p>Select a PCAP file to view packets</p>
//       </div>
//     );
//   }

//   // 🔹 Table render (MAIN CASE)
//   return (
//     <div className="card">
//       <h3>Packet Analyzer</h3>

//       <table>
//         <thead>
//           <tr>
//             <th>No</th>
//             <th>Src</th>
//             <th>Dst</th>
//             <th>Protocol</th>
//             <th>Len</th>
//           </tr>
//         </thead>

//         <tbody>
//           {packets.length === 0 ? (
//             <tr>
//               <td colSpan="5">No packets found</td>
//             </tr>
//           ) : (
//             packets.map((pkt) => (
//               <tr
//                 key={pkt.packet_no}
//                 onClick={() => onSelectPacket?.(pkt)}
//                 style={{ cursor: "pointer" }}
//               >
//                 <td>{pkt.packet_no}</td>
//                 <td>{pkt.src_ip || "-"}</td>
//                 <td>{pkt.dst_ip || "-"}</td>
//                 <td>{pkt.protocol}</td>
//                 <td>{pkt.length}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }












// import { useEffect, useState } from "react";
// import { getPackets } from "../api/pcapApi";



// export default function PacketTable({ pcapId, onSelectPacket }) {
//   const [packets, setPackets] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!pcapId) return;

//     setError(null);
//     setPackets(null); // reset when PCAP changes

//     getPackets(pcapId)
//       .then((res) => {
//         setPackets(res.data.packets || []);
//       })
//       .catch(() => {
//         setError("Failed to load packets");
//       });
//   }, [pcapId]);

//   if (!pcapId) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p>Select a PCAP file to view packets</p>
//       </div>
//     );
//   }

//   if (packets === null) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p>Analyzing packets...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p style={{ color: "red" }}>{error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="card">
//       <h3>Packet Analyzer</h3>

//       <table>
//         <thead>
//           <tr>
//             <th>No</th>
//             <th>Src</th>
//             <th>Dst</th>
//             <th>Protocol</th>
//             <th>Len</th>
//           </tr>
//         </thead>

//         <tbody>
//           {packets.length === 0 ? (
//             <tr>
//               <td colSpan="5">No packets found</td>
//             </tr>
//           ) : (
//             packets.map((pkt) => (
//               <tr
//                 key={pkt.packet_no}
//                 onClick={() => onSelectPacket?.(pkt)}
//                 style={{ cursor: "pointer" }}
//               >
//                 <td>{pkt.packet_no}</td>
//                 <td>{pkt.src_ip || "-"}</td>
//                 <td>{pkt.dst_ip || "-"}</td>
//                 <td>{pkt.protocol}</td>
//                 <td>{pkt.length}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }
















// import { useEffect, useState } from "react";
// import { getPackets } from "../api/pcapApi";

// export default function PacketTable({ pcapId }) {
//   const [packets, setPackets] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!pcapId) return;

//     setError(null);
//     setPackets(null); // reset when PCAP changes

//     getPackets(pcapId)
//       .then((res) => {
//         setPackets(res.data.packets || []);
//       })
//       .catch(() => {
//         setError("Failed to load packets");
//       });
//   }, [pcapId]);

//   if (!pcapId) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p>Select a PCAP file to view packets</p>
//       </div>
//     );
//   }

//   if (packets === null) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p>Analyzing packets...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="card">
//         <h3>Packet Analyzer</h3>
//         <p style={{ color: "red" }}>{error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="card">
//       <h3>Packet Analyzer</h3>

//       <table>
//         <thead>
//           <tr>
//             <th>No</th>
//             <th>Time</th>
//             <th>Source IP</th>
//             <th>Destination IP</th>
//             <th>Protocol</th>
//             <th>Length</th>
//           </tr>
//         </thead>

//         <tbody>
//           {packets.length === 0 ? (
//             <tr>
//               <td colSpan="6">No packets found</td>
//             </tr>
//           ) : (
//             packets.map((pkt) => (
//               <tr key={pkt.packet_no}>
//                 <td>{pkt.packet_no}</td>
//                 <td>{pkt.time}</td>
//                 <td>{pkt.src_ip || "-"}</td>
//                 <td>{pkt.dst_ip || "-"}</td>
//                 <td>{pkt.protocol}</td>
//                 <td>{pkt.length}</td>
//               </tr>
            
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

