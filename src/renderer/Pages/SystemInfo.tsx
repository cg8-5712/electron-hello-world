import { useEffect, useState } from 'react';

interface SystemInfoData {
  platform: string;
  arch: string;
  nodeVersion: string;
  chromeVersion: string;
  electronVersion: string;
  cpuCores: number;
  totalMemory: string;
  freeMemory: string;
  uptime: string;
}

function SystemInfo() {
  const [info, setInfo] = useState<SystemInfoData | null>(null);

  useEffect(() => {
    window.systemInfo.getInfo().then((data) => {
      setInfo(data);
    });
  }, []);

  if (!info) {
    return <div>Loading system info...</div>;
  }

  return (
    <div>
      <h1>System Information</h1>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <tbody>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Platform</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.platform}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Architecture</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.arch}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Node.js</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.nodeVersion}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Chrome</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.chromeVersion}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Electron</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.electronVersion}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>CPU Cores</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.cpuCores}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Total Memory</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.totalMemory}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Free Memory</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.freeMemory}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>Uptime</td>
            <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{info.uptime}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default SystemInfo;
