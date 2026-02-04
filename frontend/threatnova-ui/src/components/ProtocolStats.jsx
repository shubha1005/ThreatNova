export default function ProtocolStats({ packets }) {
  const stats = {};

  packets.forEach(pkt => {
    stats[pkt.protocol] = (stats[pkt.protocol] || 0) + 1;
  });

  return (
    <div>
      <h3>Protocol Statistics</h3>
      <ul>
        {Object.entries(stats).map(([proto, count]) => (
          <li key={proto}>
            {proto}: {count}
          </li>
        ))}
      </ul>
    </div>
  );
}
