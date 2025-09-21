import { Result, Button } from 'antd';
import ConfigSite from './../../configSite';

const PageNotFound = () => (
  <Result
    status="404"
    title="404"
    subTitle="Lo siento, el recurso que visitaste no existe."
    extra={
      <Button type="primary" href={`${ConfigSite.ROOT_APP}/dashboard`}>
        Inicio
      </Button>
    }
  />
);

export default PageNotFound;