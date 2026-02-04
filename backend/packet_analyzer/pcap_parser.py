import pyshark
import asyncio

def parse_pcap(file_path, limit=100):
    packets_data = []

    # 🔥 FIX: create event loop for Flask thread
    try:
        loop = asyncio.get_event_loop()
    except RuntimeError:
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)

    capture = pyshark.FileCapture(
        file_path,
        keep_packets=False
    )

    for i, pkt in enumerate(capture):
        if i >= limit:
            break

        packet_info = {
            "packet_no": i + 1,
            "time": pkt.sniff_time.isoformat() if hasattr(pkt, "sniff_time") else None,
            "src_ip": pkt.ip.src if hasattr(pkt, "ip") else None,
            "dst_ip": pkt.ip.dst if hasattr(pkt, "ip") else None,
            "protocol": pkt.highest_layer,
            "length": int(pkt.length)
        }

        packets_data.append(packet_info)
        
def parse_pcap_with_layers(file_path, limit=100):
    packets_data = []

    import asyncio
    try:
        asyncio.get_event_loop()
    except RuntimeError:
        asyncio.set_event_loop(asyncio.new_event_loop())

    capture = pyshark.FileCapture(file_path, keep_packets=False)

    for i, pkt in enumerate(capture):
        if i >= limit:
            break

        layers = {}

        for layer in pkt.layers:
            layer_name = layer.layer_name
            fields = {}

            for field in layer.field_names:
                try:
                    fields[field] = getattr(layer, field)
                except Exception:
                    pass

            layers[layer_name] = fields

        packets_data.append({
            "packet_no": i + 1,
            "time": pkt.sniff_time.isoformat() if hasattr(pkt, "sniff_time") else None,
            "src_ip": pkt.ip.src if hasattr(pkt, "ip") else None,
            "dst_ip": pkt.ip.dst if hasattr(pkt, "ip") else None,
            "protocol": pkt.highest_layer,
            "length": int(pkt.length),
            "layers": layers
        })

    capture.close()
    return packets_data

   


