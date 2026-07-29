import { Card, Row, Col } from "antd";

export default function FormSection(props) {
  return (
    <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
      <Col span={8}>
        <div style={{ fontSize: 14, fontWeight: "600" }}>
          {props?.title ?? null}
        </div>
        <div style={{ color: "#666" }}>{props?.description ?? null}</div>
      </Col>
      <Col span={16}>
        {props.withoutCard ? props.children : <Card>{props.children}</Card>}
      </Col>
    </Row>
  );
}
