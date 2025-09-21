import React from 'react'
import { Alert } from 'antd'
import './AlertMessage.css'

const AlertMessage = ({ status, message }) => {
  const parseResponseType = (statusCode) => {
    const statusMap = {
      200: 'success',
      201: 'success',
      204: 'warning',
      401: 'error',
      default: 'error'
    };

    return statusMap[statusCode] || statusMap.default;
  };

  return (
    <div className="container-alert-message">
      {status && message && 
        <Alert
          message={message}
          type={parseResponseType(status)}
          banner
          showIcon
          closable
        />
      }
    </div>
  );
};

export default AlertMessage;