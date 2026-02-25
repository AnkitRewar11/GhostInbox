import { useEffect, Fragment } from "react";
import parse from "html-react-parser";

import useSendMessage from "../../hooks/useSendMessage";
import formatDate from "../../utils/formatDate";

import "./styles.css";

export default function EmailDetail({ emailIDClicked, setEmailIDClicked }) {
  const { data, error, sendMessage, resetAll } = useSendMessage("GET_MESSAGE");

  useEffect(() => {
    if (emailIDClicked) {
      sendMessage({ id: emailIDClicked });
    }
  }, [emailIDClicked]);

  return (
    <div>
      {error && (
        <p className="error">⚠️ Error: {error}</p>
      )}

      {data && (
        <div className="maildetail-container">
          <div className="maildetail-header">
            <h2>Subject: {data.subject}</h2>
            <button onClick={() => {
              setEmailIDClicked(null);
              resetAll();
            }}>
              X
            </button>
          </div>

          <div className="maildetail-info">
            <div>
              <p className="from">From: {data.from.name}</p>
              <p>Address: {data.from.address}</p>
            </div>
            <p className="date">{formatDate(data.createdAt)}</p>
          </div>

          
            {/* image update */}
            {data.attachments && data.attachments.map((attachment, index) => (
              attachment.contentType.includes("image") && (
                <div key={index} className="attachment-inline-view" style={{ marginTop: '24px' }}>
                  <img 
                    src={attachment.url} 
                    alt={attachment.filename} 
                    style={{ 
                      maxWidth: '100%', 
                      height: 'auto', 
                      borderRadius: '8px',
                      display: 'block' 
                    }} 
                  />
                  <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    {attachment.filename}
                  </p>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
