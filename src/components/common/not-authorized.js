
import React from 'react';
import { Result, Button } from 'antd';
import configSite from './../../configSite';

const NotAuthorized = () => <Result
status="403"
title="401"
subTitle="Lo siento, tu no estas autorizado para acceder a esta recurso."
extra={<Button type="primary" href={configSite.LOGIN_URL}>Acceder</Button>}
/>

export default NotAuthorized;