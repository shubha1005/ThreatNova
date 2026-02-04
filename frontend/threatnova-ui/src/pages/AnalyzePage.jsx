import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPackets } from "../api/pcapApi";
import PacketTable from "../components/PacketTable";
import PacketDetails from "../components/PacketDetails";
import ProtocolStats from "../components/ProtocolStats";

export default function AnalyzePage() {
  const { pcapId } = useParams();
  const [packets, setPackets] = useState([]);
  const [selectedPacket, setSelectedPacket] = useState(null);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    getPackets(pcapId).then(res => {
      setPackets(res.data.packets);
    });
  }, [pcapId]);

  const filteredPackets = packets.filter(pkt =>
    pkt.protocol.toLowerCase().includes(filter.toLowerCase()) ||
    pkt.src_ip?.includes(filter) ||
    pkt.dst_ip?.includes(filter)
  );

  return (
    <div className="analyze-layout">
      {/* LEFT PANEL */}
      <div className="analyze-left">
  <input
    placeholder="Filter by IP / Protocol"
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
  />

  {filteredPackets.length === 0 ? (
    <div className="empty-state">
      Select a PCAP file to view packets
    </div>
  ) : (
    <div className="packet-table-wrapper">
      <PacketTable
        packets={filteredPackets}
        onSelectPacket={setSelectedPacket}
      />
    </div>
  )}
</div>

      {/* <div className="analyze-left">
        <input
          placeholder="Filter by IP / Protocol"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        {filteredPackets.length === 0 ? (
          <div className="empty-state">
            Select a PCAP file to view packets
          </div>
        ) : (
          <PacketTable
            packets={filteredPackets}
            onSelectPacket={setSelectedPacket}
          />
        )}
      </div> */}

      {/* RIGHT PANEL */}
      <div className="analyze-right">
  <ProtocolStats packets={packets} />

  <div className="packet-details-wrapper">
    <PacketDetails packet={selectedPacket} />
  </div>
</div>

      {/* <div className="analyze-right">
        <ProtocolStats packets={packets} />
        <PacketDetails packet={selectedPacket} />
      </div> */}
    </div>
  );
}





// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { getPackets } from "../api/pcapApi";
// import PacketTable from "../components/PacketTable";
// import PacketDetails from "../components/PacketDetails";
// import ProtocolStats from "../components/ProtocolStats";

// export default function AnalyzePage() {
//   const { pcapId } = useParams();
//   const [packets, setPackets] = useState([]);
//   const [selectedPacket, setSelectedPacket] = useState(null);
//   const [filter, setFilter] = useState("");

//   useEffect(() => {
//     getPackets(pcapId).then(res => {
//       setPackets(res.data.packets);
//     });
//   }, [pcapId]);

//   const filteredPackets = packets.filter(pkt =>
//     pkt.protocol.toLowerCase().includes(filter.toLowerCase()) ||
//     pkt.src_ip?.includes(filter) ||
//     pkt.dst_ip?.includes(filter)
//   );

//   return (
//     <div className="analyze-layout">
//       <div className="analyze-left">
//         <input
//           placeholder="Filter by IP / Protocol"
//           value={filter}
//           onChange={e => setFilter(e.target.value)}
//         />

//         <PacketTable
//           packets={filteredPackets}
//           onSelectPacket={setSelectedPacket}
//         />
//       </div>

//       <div className="analyze-right">
//         <ProtocolStats packets={packets} />
//         <PacketDetails packet={selectedPacket} />
//       </div>
//     </div>
//   );
// }



// import { useParams } from "react-router-dom";
// import PacketTable from "../components/PacketTable";

// export default function AnalyzePage() {
//   const { pcapId } = useParams();

//   return (
//     <div className="analyze-page">
//       <h2>PCAP Packet Analysis</h2>

//       <PacketTable pcapId={pcapId} />
//     </div>
//   );
// }
