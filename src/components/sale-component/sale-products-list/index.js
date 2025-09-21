import React, { useContext } from "react";
import { Table, Button, Tooltip, InputNumber, Space } from "antd";
import { MinusOutlined } from "@ant-design/icons";
import SaleContext from "./../sale-products-context";
import "./sale-products-list.css";

const SaleProductList = ({ products }) => {
  const { addProductsSelected, removeProductsSelected } = useContext(SaleContext);

  const onChangeQuantity = (val, record) => {
    if (val) {
      if (val > record.quantity) {
        addProductsSelected(record);
      } else {
        removeProductsSelected(record);
      }
    }
  };

  const onClickMinus = (record) => {
    removeProductsSelected(record);
  };

  const columns = [
    {
      title: "Producto",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "P/U",
      dataIndex: "unitPrice",
      key: "unitPrice",
    },
    {
      title: "Cant.",
      dataIndex: "quantity",
      key: "quantity",
      render: (text, record) => (
        <InputNumber
          defaultValue={text}
          value={text}
          min={1}
          max={100000}
          onChange={(val) => onChangeQuantity(val, record)}
        />
      ),
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      render: (value) => (
        <Button block type="dashed">
          {value}
        </Button>
      ),
    },
    {
      title: "Quitar",
      key: "action",
      render: (_, record) => (
        <Space.Compact>
          <Tooltip placement="right" title="Quitar">
            <Button
              danger
              onClick={() => onClickMinus(record)}
              icon={<MinusOutlined />}
            />
          </Tooltip>
        </Space.Compact>
      ),
    },
  ];

  return (
    <Table
      className="product-list-table"
      dataSource={products}
      rowKey="id"
      columns={columns}
      size="small"
      pagination={false}
    />
  );
};

export default SaleProductList;
