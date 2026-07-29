import React from "react";
import { Card, Typography, Row, Col } from "antd";

const { Text, Link } = Typography;

const HeaderViewPage = ({ data }) => {
  if (!data || !data.header) return null;

  const { menus } = data.header;

  return (

      <Card title="Header Menu" style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {menus.map((menu, index) => (
            <Col span={8} key={index} className="h-full">
              <Card style={{height:"100%"}} size="small" type="inner">
                <Text strong>{menu?.item_name}</Text>
                <br />
                <Link href={menu?.redirect_path || "#"} target="_blank">
                  {menu?.redirect_path || "No Link"}
                </Link>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
 
  );
};

export default HeaderViewPage;
