import React from 'react';

const AnalyticsDashboard = () => {
  return (
    <div style={{ width: '100%', height: '100vh', overflow: 'hidden' }}>
      <iframe
        title="Vet and Pets Analytics Dashboard"
        width="100%"
        height="100%"
        src="https://lookerstudio.google.com/embed/reporting/2cd6fe75-dd2f-49a0-bc8f-bd04df1ff9f8/page/LzBGG"
        style={{ border: 0 }}
        allowFullScreen
        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
};

export default AnalyticsDashboard;
