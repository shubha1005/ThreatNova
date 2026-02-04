// import { useState } from "react";
// import PcapUpload from "../components/PcapUpload";
// import PcapTable from "../components/PcapTable";

// export default function Dashboard() {
//   const [refresh, setRefresh] = useState(0);

//   return (
//     <div>
//       <h2>ThreatNova – PCAP Manager</h2>
//       <PcapUpload onSuccess={() => setRefresh(r => r + 1)} />
//       <PcapTable refresh={refresh} />
//     </div>
//   );
// }
// import { useState } from "react";
// import PcapUpload from "../components/PcapUpload";
// import PcapTable from "../components/PacketTable";
// import PacketTable from "../components/PacketTable";

// export default function Dashboard() {
//   const [refresh, setRefresh] = useState(0);
//   const [selectedPcap, setSelectedPcap] = useState(null);

//   return (
//     <div className="dashboard">
//       <h2>ThreatNova – Packet Analyzer</h2>

//       <div className="card">
//         <PcapUpload onSuccess={() => setRefresh(r => r + 1)} />
//       </div>

//       <div className="card">
//         <PcapTable
//           refresh={refresh}
//           onSelect={setSelectedPcap}
//         />
//       </div>

//       <PacketTable pcapId={selectedPcap} />
//     </div>
//   );
// }


import { useState } from "react";
import PcapUpload from "../components/PcapUpload";
import PcapTable from "../components/PcapTable";
import PacketTable from "../components/PacketTable";

export default function Dashboard() {
  const [refresh, setRefresh] = useState(0);
  const [selectedPcap, setSelectedPcap] = useState(null);

  return (
    <div className="dashboard">
      <h2>ThreatNova – Packet Analyzer</h2>

      <div className="card">
        <PcapUpload onSuccess={() => setRefresh(r => r + 1)} />
      </div>

      <div className="card">
        <PcapTable
          refresh={refresh}
          onSelectPcap={setSelectedPcap}
        />
      </div>

      <div className="card">
        <PacketTable pcapId={selectedPcap} />
      </div>
    </div>
  );
}
