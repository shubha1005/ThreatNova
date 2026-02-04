export default function PacketDetails({ packet }) {
  if (!packet) {
    return <p>Select a packet to view details</p>;
  }

  return (
    <div>
      <h3>Packet #{packet.packet_no} Details</h3>

      {Object.entries(packet.layers).map(([layer, fields]) => (
        <div key={layer}>
          <h4>{layer.toUpperCase()}</h4>
          <ul>
            {Object.entries(fields).map(([k, v]) => (
              <li key={k}>
                <strong>{k}</strong>: {String(v)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
