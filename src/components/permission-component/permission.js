import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { 
  Form, Select, Button, Card, Row, Col, 
  Spin, Dropdown, Menu, Table, Checkbox 
} from 'antd';
import {
  SaveOutlined,
  DownOutlined,
  FileExcelOutlined
} from '@ant-design/icons';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
import equal from 'fast-deep-equal';
import esES from '../../assets/i18n/es_ES.json';
import { toPascalCase } from '../common/r-util';
import './permission.css';

const { Option, OptGroup } = Select;

const PermissionComponent = ({
  onFetchAllRoles,
  onFetchAllPermissions,
  onSavePermissions,
  roles = [],
  permissions: propsPermissions = [],
  loading = false
}) => {
  // Estados locales
  const [localLoading, setLocalLoading] = useState(false);
  const [roleSelected, setRoleSelected] = useState(undefined);
  const [permissions, setPermissions] = useState([]);
  
  // Referencias
  const [form] = Form.useForm();
  const prevPropsRef = useRef({});

  // Columnas de la tabla memoizadas
  const columns = useMemo(() => [
    {
      title: 'Recursos',
      dataIndex: 'title',
      key: 'title',
      render: text => <strong>{text}</strong>
    },
    {
      title: 'Descripcion',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Acceder',
      dataIndex: 'read',
      key: 'read',
      className: 'column-table-permissions',
      render: value => <Checkbox name="read" checked={value} />
    },
    {
      title: 'Crear',
      dataIndex: 'create',
      key: 'create',
      className: 'column-table-permissions',
      render: value => <Checkbox name="create" checked={value} />
    },
    {
      title: 'Modificar',
      dataIndex: 'update',
      key: 'update',
      className: 'column-table-permissions',
      render: value => <Checkbox name="update" checked={value} />
    },
    {
      title: 'Eliminar',
      dataIndex: 'delete',
      key: 'delete',
      className: 'column-table-permissions',
      render: value => <Checkbox name="delete" checked={value} />
    },
  ], []);

  // Función para formatear permisos para exportación
  const formatPermissionToExport = useCallback((permissions) => {
    return permissions.map(permission => ({
      'Recurso': permission.title,
      'Descripcion': permission.description,
      'Acceder': permission.read ? 'SI' : 'NO',
      'Crear': permission.create ? 'SI' : 'NO',
      'Modificar': permission.update ? 'SI' : 'NO',
      'Eliminar': permission.delete ? 'SI' : 'NO'
    }));
  }, []);

  // Función para exportar a Excel
  const exportToExcel = useCallback((csvData, fileName) => {
    if (!csvData || !fileName) return;

    try {
      const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
      const fileExtension = '.xlsx';
      const date = new Date();
      const name = `${fileName}-${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}${date.getHours().toString().padStart(2, '0')}${date.getMinutes().toString().padStart(2, '0')}${date.getSeconds().toString().padStart(2, '0')}`;

      const ws = XLSX.utils.json_to_sheet(csvData);
      const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const data = new Blob([excelBuffer], { type: fileType });
      FileSaver.saveAs(data, name + fileExtension);
    } catch (error) {
      console.error('Error exporting to Excel:', error);
    }
  }, []);

  // Menú de exportación memoizado
  const exportMenu = useMemo(() => (
    <Menu>
      <Menu.Item
        key="1"
        onClick={() => {
          const fileName = `${esES.PERMISSION.TITLE} ${roleSelected?.name || ''}`;
          exportToExcel(formatPermissionToExport(permissions), fileName);
        }}
        icon={<FileExcelOutlined />}
      >
        Excel
      </Menu.Item>
    </Menu>
  ), [permissions, roleSelected, exportToExcel, formatPermissionToExport]);

  // Efecto inicial para cargar roles
  useEffect(() => {
    onFetchAllRoles?.();
  }, [onFetchAllRoles]);

  // Efecto para manejar cambios en loading
  useEffect(() => {
    if (!equal(loading, prevPropsRef.current.loading)) {
      setLocalLoading(loading);
    }
    prevPropsRef.current.loading = loading;
  }, [loading]);

  // Efecto para manejar cambios en permissions
  useEffect(() => {
    if (!equal(propsPermissions, prevPropsRef.current.permissions)) {
      const data = propsPermissions.map(element => {
        const cleanElement = { ...element };
        // Convertir null a undefined
        Object.keys(cleanElement).forEach(key => {
          if (cleanElement[key] === null) {
            cleanElement[key] = undefined;
          }
        });
        return cleanElement;
      });
      setPermissions(data);
    }
    prevPropsRef.current.permissions = propsPermissions;
  }, [propsPermissions]);

  // Función para actualizar permisos
  const updatePermissions = useCallback((row, permission) => {
    setPermissions(prevPermissions => {
      return prevPermissions.map(r => {
        if (r.idResource === row.idResource) {
          return {
            ...r,
            [permission]: !r[permission],
            idRole: roleSelected?.id || r.idRole
          };
        }
        return r;
      });
    });
  }, [roleSelected]);

  // Función para manejar submit
  const handleSubmit = useCallback(async (e) => {
    e?.preventDefault();
    
    if (!onSavePermissions) return;

    try {
      await form.validateFields();
      onSavePermissions(permissions);
    } catch (error) {
      console.error('Error validating form:', error);
    }
  }, [form, permissions, onSavePermissions]);

  // Función para manejar cambio de rol
  const onChangeRole = useCallback((value) => {
    if (value) {
      try {
        const role = JSON.parse(value);
        if (role.id) {
          onFetchAllPermissions?.(role.id);
          setRoleSelected(role);
        }
      } catch (error) {
        console.error('Error parsing role:', error);
      }
    } else {
      setRoleSelected(undefined);
      setPermissions([]);
    }
  }, [onFetchAllPermissions]);

  // Función para manejar clics en filas
  const onRowClick = useCallback((record) => ({
    onClick: (event) => {
      const target = event.target;
      if (target.tagName.toUpperCase() === 'INPUT' && target.name) {
        updatePermissions(record, target.name);
      }
    }
  }), [updatePermissions]);

  // Grupo de roles memoizado
  const roleGroup = useMemo(() => {
    if (!roles?.length) return null;

    return (
      <OptGroup label={esES.PERMISSION.ROLES}>
        {roles.map(role => (
          <Option key={role.id} value={JSON.stringify(role)}>
            {toPascalCase(role.name)}
          </Option>
        ))}
      </OptGroup>
    );
  }, [roles]);

  // Validación de botones
  const isRoleSelected = Boolean(roleSelected);
  const isSaveDisabled = !isRoleSelected || localLoading;

  return (
    <Card title={esES.PERMISSION.TITLE}>
      <Form form={form} onFinish={handleSubmit}>
        <Row gutter={[24, 24]}>
          <Col span={8}>
            <h3>{esES.PERMISSION.STEP_ONE}</h3>
            <Form.Item name="role">
              <Select
                showSearch
                allowClear
                placeholder={esES.PERMISSION.SELECT_ROL}
                optionFilterProp="children"
                onChange={onChangeRole}
                filterOption={(input, option) =>
                  option?.children?.toLowerCase().includes(input.toLowerCase())
                }
              >
                {roleGroup}
              </Select>
            </Form.Item>
          </Col>
          
          <Col offset={8} span={8} style={{ textAlign: 'right' }} className="table-action-buttons">
            <Button
              type="primary"
              onClick={handleSubmit}
              disabled={isSaveDisabled}
              icon={<SaveOutlined />}
              style={{ marginRight: 8 }}
            >
              {esES.PERMISSION.SAVE}
            </Button>
            
            <Dropdown
              overlay={exportMenu}
              disabled={!isRoleSelected}
              placement="bottomRight"
            >
              <Button icon={<DownOutlined />}>
                {esES.TABLE.BUTTONS.EXPORT}
              </Button>
            </Dropdown>
          </Col>
        </Row>

        <Row gutter={[24, 24]}>
          <Col span={24}>
            <h3>{esES.PERMISSION.STEP_TWO}</h3>
            <Spin tip={esES.TABLE.SPINNER} spinning={localLoading}>
              <Table
                className="table-permissions"
                bordered
                pagination={false}
                columns={columns}
                dataSource={permissions}
                rowKey="idResource"
                onRow={onRowClick}
                size="middle"
                scroll={{ x: true }}
                locale={{
                  emptyText: isRoleSelected 
                    ? 'No hay permisos disponibles' 
                    : 'Seleccione un rol para ver los permisos'
                }}
              />
            </Spin>
          </Col>
        </Row>
      </Form>
    </Card>
  );
};

export default PermissionComponent;