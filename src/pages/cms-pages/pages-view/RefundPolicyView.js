import React from "react";
import { Card, Typography, Collapse, Empty } from "antd";
import { CaretRightOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

const RefundPolicyView = ({ data }) => {
  if (!data || !data.pageData) return null;

  const { title, sections = [] } = data.pageData.refundPolicySection || {};

  return (
    <Card
      title="Refund Policy Section"
      style={{ marginBottom: 24 }}
      size="small"
      type="inner"
    >
      {/* Page Title */}
      <Paragraph>
        <b>Title: </b>{title || "N/A"}
      </Paragraph>

      {/* Sections */}
      <Card
        title="Refund Policy Details"
        style={{ borderRadius: 8 }}
        size="small"
        type="inner"
      >
        {sections.length > 0 ? (
          <Collapse
            size="small"
            bordered={false}
            defaultActiveKey={["0"]}
            expandIcon={({ isActive }) => (
              <CaretRightOutlined rotate={isActive ? 90 : 0} />
            )}
          >
            {sections.map((section, index) => (
              <Panel
                key={index}
                header={<Title level={5}>{section.title || `Section ${index + 1}`}</Title>}
              >
                <div dangerouslySetInnerHTML={{ __html: section.description }} />
              </Panel>
            ))}
          </Collapse>
        ) : (
          <Empty description="No refund policy sections added yet." />
        )}
      </Card>
    </Card>
  );
};

export default RefundPolicyView;
