import React from 'react';

const HorizontalData = () => {
  const dataItems = [
    { id: 1, label: 'Item 1', value: 'Data A' },
    { id: 2, label: 'Item 2', value: 'Data B' },
    { id: 3, label: 'Item 3', value: 'Data C' },
    { id: 4, label: 'Item 4', value: 'Data D' },
  ];

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'row', 
      gap: '20px', 
      padding: '20px', 
      justifyContent: 'center',
      backgroundColor: '#f0f0f0'
    }}>
      {dataItems.map((item) => (
        <div key={item.id} style={{
          border: '1px solid #ccc',
          padding: '15px',
          borderRadius: '8px',
          backgroundColor: 'white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          minWidth: '0px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '1rem' }}>{item.label}</h3>
          <p style={{ margin: 0, color: '#666' }}>{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default HorizontalData;
