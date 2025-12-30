import { useState, useEffect } from 'react';

export const useDemandAPI = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  const fetchLowDemand = async () => {
    try {
      // Use explicit IP to ensure stable handshake with Flask
      const response = await fetch('http://127.0.0.1:5000/low-demand-products', {
        mode: 'cors',
        headers: { 'Accept': 'application/json' }
      });
      
      if (!response.ok) throw new Error("Terminal Link Failed");
      
      const result = await response.json();
      setData(result);
      setError(null);
    } catch (err) {
      console.error("EOL_SYNC_ERROR:", err);
      setError("FAILED_TO_SYNC_WITH_EOL_TERMINAL");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLowDemand();

    // AUTO-REFRESH: Maintained at 60 seconds
    const interval = setInterval(() => {
      console.log("EOL_SYSTEM: AUTO_RESYNC_INITIATED");
      fetchLowDemand();
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return { data, loading, error, refresh: fetchLowDemand };
};