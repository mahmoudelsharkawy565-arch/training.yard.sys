'use client';
import * as XLSX from 'xlsx';
import { useEffect, useState } from 'react';
const USERS = [
  {
    username: 'mahmoud',
    password: '1234',

    role: 'admin',
  },

  {
    username: 'sameh',
    password: '123456',

    role: 'user',
  },

  {
    username: 'shatta',
    password: '123456',

    role: 'user',
  },
];

export default function Home() {
  const [selected, setSelected] = useState('');
  const [currentArea, setCurrentArea] = useState('');
  const [userPosition, setUserPosition] = useState({
    left: '50%',
    top: '50%',
  });
  const [loggedIn, setLoggedIn] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [userRole, setUserRole] = useState('');
  const [excelData, setExcelData] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [foundArea, setFoundArea] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const labels = [
    // AREAS

    {
      name: 'SHED AREA',

      left: '26%',
      top: '17%',

      color: '#ef4444',

      lat: 29.9667,
      lng: 32.50735,
    },

    {
      name: 'Area E',

      left: '49%',
      top: '16%',

      color: '#f97316',

      lat: 29.96664,
      lng: 32.50748,
    },

    {
      name: 'Area D',

      left: '53%',
      top: '23%',

      color: '#3b82f6',

      lat: 29.9665,
      lng: 32.50762,
    },

    {
      name: 'Area C2',

      left: '53%',
      top: '31%',

      color: '#06b6d4',

      lat: 29.96636,
      lng: 32.50776,
    },

    {
      name: 'Area C1',

      left: '56%',
      top: '38%',

      color: '#0ea5e9',

      lat: 29.96626,
      lng: 32.50786,
    },

    {
      name: 'Area C',

      left: '73%',
      top: '33%',

      color: '#22c55e',

      lat: 29.96618,
      lng: 32.508,
    },

    {
      name: 'Area B',

      left: '77%',
      top: '38%',

      color: '#84cc16',

      lat: 29.96604,
      lng: 32.50812,
    },

    {
      name: 'Area A2',

      left: '66%',
      top: '46%',

      color: '#eab308',

      lat: 29.96588,
      lng: 32.50818,
    },

    {
      name: 'Area A',

      left: '82%',
      top: '48%',

      color: '#f43f5e',

      lat: 29.96595,
      lng: 32.5085,
    },

    {
      name: 'Area A1',

      left: '69%',
      top: '57%',

      color: '#a855f7',

      lat: 29.96582,
      lng: 32.50832,
    },

    {
      name: 'Area F',

      left: '38%',
      top: '38%',

      color: '#14b8a6',

      lat: 29.9657,
      lng: 32.5079,
    },

    {
      name: 'Area G',

      left: '55%',
      top: '74%',

      color: '#ec4899',

      lat: 29.9653,
      lng: 32.50815,
    },

    {
      name: 'Area O',

      left: '79%',
      top: '80%',

      color: '#8b5cf6',

      lat: 29.96515,
      lng: 32.5086,
    },

    // SLIPPERS

    {
      name: 'SLIPPER 14',

      left: '8%',
      top: '22%',

      color: '#38bdf8',

      lat: 29.96685,
      lng: 32.507,
    },

    {
      name: 'SLIPPER 13',

      left: '8%',
      top: '26%',

      color: '#38bdf8',

      lat: 29.96678,
      lng: 32.50702,
    },

    {
      name: 'SLIPPER 12',

      left: '9%',
      top: '31%',

      color: '#38bdf8',

      lat: 29.9667,
      lng: 32.50705,
    },

    {
      name: 'SLIPPER 11',

      left: '9.5%',
      top: '36%',

      color: '#38bdf8',

      lat: 29.96662,
      lng: 32.50708,
    },

    {
      name: 'SLIPPER 10',

      left: '11%',
      top: '40%',

      color: '#38bdf8',

      lat: 29.96654,
      lng: 32.50712,
    },

    {
      name: 'SLIPPER 9',

      left: '12%',
      top: '45%',

      color: '#38bdf8',

      lat: 29.96645,
      lng: 32.50718,
    },

    {
      name: 'SLIPPER 8',

      left: '13%',
      top: '50%',

      color: '#38bdf8',

      lat: 29.96636,
      lng: 32.50724,
    },

    {
      name: 'SLIPPER 7',

      left: '14%',
      top: '54%',

      color: '#38bdf8',

      lat: 29.96626,
      lng: 32.5073,
    },

    {
      name: 'SLIPPER 6',

      left: '15%',
      top: '58%',

      color: '#38bdf8',

      lat: 29.96615,
      lng: 32.50736,
    },

    {
      name: 'SLIPPER 5',

      left: '16%',
      top: '62%',

      color: '#38bdf8',

      lat: 29.96602,
      lng: 32.50745,
    },

    {
      name: 'SLIPPER 4',

      left: '17%',
      top: '67%',

      color: '#38bdf8',

      lat: 29.9659,
      lng: 32.50752,
    },

    {
      name: 'SLIPPER 3',

      left: '18%',
      top: '72%',

      color: '#38bdf8',

      lat: 29.96578,
      lng: 32.5076,
    },

    {
      name: 'SLIPPER 2',

      left: '19%',
      top: '76%',

      color: '#38bdf8',

      lat: 29.96565,
      lng: 32.5077,
    },

    {
      name: 'SLIPPER 1',

      left: '19%',
      top: '80%',

      color: '#38bdf8',

      lat: 29.9655,
      lng: 32.50782,
    },
    {
      name: 'SLIPPER A',

      left: '26%',
      top: '73%',

      color: '#38bdf8',

      lat: 29.9656,
      lng: 32.50775,
    },

    {
      name: 'SLIPPER B',

      left: '26%',
      top: '70.5%',

      color: '#38bdf8',

      lat: 29.9657,
      lng: 32.50768,
    },

    {
      name: 'SLIPPER C',

      left: '26%',
      top: '68%',

      color: '#38bdf8',

      lat: 29.9658,
      lng: 32.50762,
    },

    {
      name: 'SLIPPER D',

      left: '25%',
      top: '63%',

      color: '#38bdf8',

      lat: 29.96595,
      lng: 32.50752,
    },

    {
      name: 'SLIPPER E',

      left: '25%',
      top: '60%',

      color: '#38bdf8',

      lat: 29.96605,
      lng: 32.50745,
    },

    {
      name: 'SLIPPER F',

      left: '34%',
      top: '76%',

      color: '#38bdf8',

      lat: 29.96535,
      lng: 32.5079,
    },

    {
      name: 'SLIPPER G',

      left: '30%',
      top: '78%',

      color: '#38bdf8',

      lat: 29.96525,
      lng: 32.50798,
    },
  ];
  const selectedData = excelData.filter(
    (item: any) =>
      item.AREAS?.toString().trim().toLowerCase() === selected.toLowerCase()
  );
  const handleSearch = () => {
    const foundItem = excelData.find((item: any) =>
      Object.values(item).join(' ').toLowerCase().includes(search.toLowerCase())
    );
    if (foundItem) {
      setFoundArea(foundItem.AREAS);
      setSelected(foundItem.AREAS);
    } else {
      alert('Item not found');
    }
  };
  useEffect(() => {
    fetch('/materials.xlsx')
      .then((res) => res.arrayBuffer())
      .then((ab) => {
        const workbook = XLSX.read(ab, { type: 'array' });

        const sheet = workbook.Sheets[workbook.SheetNames[0]];

        const data = XLSX.utils.sheet_to_json(sheet);

        setExcelData(data);
        console.log(data);
      });
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const minLat = 29.9651;
        const maxLat = 29.9669;

        const minLng = 32.507;
        const maxLng = 32.5087;

        const left = ((lng - minLng) / (maxLng - minLng)) * 100;

        const top = 100 - ((lat - minLat) / (maxLat - minLat)) * 100;

        setUserPosition({
          left: `${left}%`,
          top: `${top}%`,
        });
        console.log(lat, lng);

        if (lat && lng) {
          let nearestArea = '';
          let nearestDistance = Infinity;

          labels.forEach((area) => {
            if (!area.lat || !area.lng) return;

            const distance = Math.sqrt(
              Math.pow(lat - area.lat, 2) + Math.pow(lng - area.lng, 2)
            );

            if (distance < nearestDistance) {
              nearestDistance = distance;

              nearestArea = area.name;
            }
          });

          setCurrentArea(nearestArea);
        }
      },

      (error) => {
        console.log(error);
      },

      {
        enableHighAccuracy: true,
      }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);
  const handleLogin = () => {
    const user = USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      setLoggedIn(true);

      setUserRole(user.role);
    } else {
      alert('Wrong Username or Password');
    }
  };
  if (!loggedIn) {
    return (
      <div
        style={{
          width: '100%',
          height: '100vh',

          background: '#0f172a',

          display: 'flex',

          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '320px',

            background: '#111827',

            padding: '24px',

            borderRadius: '18px',

            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <h1
            style={{
              color: 'white',

              marginBottom: '20px',

              textAlign: 'center',
            }}
          >
            Yard Login
          </h1>

          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: '100%',

              padding: '12px',

              marginBottom: '12px',

              borderRadius: '10px',

              border: 'none',
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',

              padding: '12px',

              marginBottom: '12px',

              borderRadius: '10px',

              border: 'none',
            }}
          />

          <button
            onClick={handleLogin}
            style={{
              width: '100%',

              padding: '12px',

              background: '#2563eb',

              color: 'white',

              border: 'none',

              borderRadius: '10px',

              fontWeight: 'bold',

              cursor: 'pointer',
            }}
          >
            Login
          </button>
        </div>
      </div>
    );
  }
  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        background: '#0f172a',
        overflow: 'hidden',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',

            left: '20px',
            top: '20px',

            zIndex: 9999,

            background: 'rgba(15,23,42,0.9)',

            color: '#22c55e',

            padding: '12px 16px',

            borderRadius: '12px',

            border: '1px solid rgba(255,255,255,0.1)',

            fontWeight: 'bold',

            boxShadow: '0 0 20px rgba(0,0,0,0.4)',
          }}
        >
          📍 Near:
          <br />
          {currentArea || 'Detecting...'}
        </div>
        <div
          style={{
            position: 'absolute',

            left: userPosition.left,
            top: userPosition.top,

            transform: 'translate(-50%, -50%)',

            width: '18px',
            height: '18px',

            borderRadius: '50%',

            background: '#3b82f6',

            border: '3px solid white',

            zIndex: 9999,

            boxShadow: '0 0 25px #3b82f6',

            transition: '0.8s linear',
          }}
        />
        <div
          style={{
            zIndex: 9999,
            display: 'flex',
            gap: '10px',
            margin: '20px',
            justifyContent: 'flex-end',
          }}
        >
          <input
            type="text"
            placeholder="Search material..."
            value={search}
            onChange={(e) => {
              const value = e.target.value;

              setSearch(value);

              if (value.length > 1) {
                const results = excelData.filter((item: any) =>
                  Object.values(item)
                    .join(' ')
                    .toLowerCase()
                    .includes(value.toLowerCase())
                );

                setSuggestions(results.slice(0, 5));
              } else {
                setSuggestions([]);
              }
            }}
            style={{
              padding: '10px',
              borderRadius: '10px',
              border: 'none',
              width: '220px',
            }}
          />
          {suggestions.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '50px',
                width: '220px',
                background: '#111827',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {suggestions.map((item: any, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setSearch(item['MMT.'] || '');

                    setFoundArea(item.AREAS);

                    setSuggestions([]);

                    alert(`Found in ${item.AREAS}`);
                  }}
                  style={{
                    padding: '10px',
                    cursor: 'pointer',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    color: 'white',
                    fontSize: '12px',
                  }}
                >
                  {item['MMT.']}
                </div>
              ))}
            </div>
          )}
          <button
            onClick={handleSearch}
            style={{
              padding: '10px 16px',
              borderRadius: '10px',
              border: 'none',
              background: '#2563eb',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Search
          </button>
        </div>
        <img
          src="/yard-layout.png"
          style={{
            width: '100%',
            display: 'block',
          }}
        />
        {labels.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelected(item.name)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                'translate(-50%, -50%) scale(1.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                'translate(-50%, -50%) scale(1)';
            }}
            style={{
              position: 'absolute',

              left: item.left,
              top: item.top,

              transform: 'translate(-50%, -50%) scale(1)',

              background:
                foundArea === item.name
                  ? '#facc15'
                  : item.color === '#38bdf8'
                  ? 'rgba(56,189,248,0.22)'
                  : `${item.color}DD`,

              color: 'white',

              padding: item.color === '#38bdf8' ? '3px 8px' : '5px 11px',

              borderRadius: '7px',

              border:
                item.color === '#38bdf8'
                  ? '1px solid rgba(56,189,248,0.9)'
                  : `1px solid ${item.color}`,

              fontWeight: '700',

              fontSize: item.color === '#38bdf8' ? '9px' : '12px',

              letterSpacing: '0.4px',

              cursor: 'pointer',

              whiteSpace: 'nowrap',

              backdropFilter: 'blur(2px)',

              textShadow: '0 1px 4px rgba(0,0,0,1)',

              boxShadow:
                item.color === '#38bdf8'
                  ? '0 0 10px rgba(56,189,248,0.45)'
                  : `0 0 12px ${item.color}55`,

              transition: '0.18s ease',
            }}
          >
            {item.name}
          </div>
        ))}
      </div>

      {selected && (
        <div
          style={{
            position: 'fixed',

            right: '20px',
            top: '20px',

            background: 'rgba(17,24,39,0.92)',

            color: 'white',

            padding: '18px',

            borderRadius: '14px',

            width: '300px',
            overflowX: 'auto',
            overflowY: 'auto',
            maxHeight: '85vh',
            zIndex: 999,

            border: '1px solid rgba(255,255,255,0.1)',

            boxShadow: '0 0 25px rgba(0,0,0,0.55)',
          }}
        >
          <h2
            style={{
              marginBottom: '10px',
              fontSize: '16px',
            }}
          >
            {selected}
          </h2>
          {selectedData.length > 0 ? (
            <div
              style={{
                maxHeight: '300px',
                overflowY: 'auto',
                marginTop: '10px',
              }}
            >
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  marginTop: '10px',
                  fontSize: '12px',
                  color: 'white',
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: '#1e293b',
                    }}
                  >
                    {Object.keys(selectedData[0] || {}).map((key) => (
                      <th
                        key={key}
                        style={{
                          padding: '8px',
                          border: '1px solid rgba(255,255,255,0.1)',
                          textAlign: 'left',
                        }}
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {selectedData.map((row: any, index) => (
                    <tr key={index}>
                      {Object.values(row).map((value: any, i) => (
                        <td
                          key={i}
                          style={{
                            padding: '8px',
                            border: '1px solid rgba(255,255,255,0.08)',
                          }}
                        >
                          {String(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div
              style={{
                color: '#cbd5e1',
                fontSize: '11px',
                marginTop: '10px',
              }}
            >
              No data found
            </div>
          )}
          <button
            onClick={() => setSelected('')}
            style={{
              marginTop: '14px',

              width: '100%',

              padding: '10px',

              border: 'none',

              borderRadius: '10px',

              background: '#2563eb',

              color: 'white',

              cursor: 'pointer',

              fontWeight: 'bold',
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
