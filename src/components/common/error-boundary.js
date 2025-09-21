import { Component } from 'react';
import { useNavigate } from 'react-router-dom';
import ConfigSite from './../../configSite';
import { Result, Button } from 'antd';
import esES from '../../assets/i18n/es_ES.json';

// Componente funcional para el contenido de error
const ErrorContent = () => {
  const navigate = useNavigate();

  const handlerClick = () => {
    setTimeout(() => {
      // Usar navigate en lugar de window.location.reload
      navigate(`${ConfigSite.ROOT_APP}/dashboard`);
      window.location.reload(); // Solo si es necesario recargar
    }, 1000);
  };

  return (
    <Result 
      status="warning" 
      title={esES.PROFILE.ERROR_MESSAGE}
      extra={
        <Button type="primary" key="gohome" onClick={handlerClick}>
          {esES.PROFILE.GO_HOME}
        </Button>
      } 
    />
  );
};

// Error Boundary debe seguir siendo class component
class ErrorBoundary extends Component {
  state = { hasError: false };

  componentDidCatch(error, info) {
    this.setState({ hasError: true });
    // Opcional: enviar error a servicio de monitoreo
    // logErrorToMyService(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorContent />;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;