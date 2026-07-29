import React from "react";
import { Card, Typography, Collapse, Empty } from "antd";
import { CaretRightOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

const DisclaimerPageView = ({ data }) => {
  if (!data || !data.pageData) return null;

  const { heading, sections = [] } = data.pageData?.disclaimerSection || {};

  return (
    <Card
      title="Disclaimer Section"
      style={{ marginBottom: 24 }}
      size="small"
      type="inner"
    >
      {/* Heading */}
      <Paragraph>
        <b>Heading: </b>
        {heading || "N/A"}
      </Paragraph>

      {/* Sections */}
      <Card
        title="Disclaimer Details"
        style={{ borderRadius: 8 }}
        size="small"
        type="inner"
      >
        {sections.length ? (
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
                header={<Title level={5}>{section.title || `Section ${index + 1}`}</Title>}
                key={index}
              >
                <div dangerouslySetInnerHTML={{ __html: section.content }} />
              </Panel>
            ))}
          </Collapse>
        ) : (
          <Empty description="No disclaimer sections added yet." />
        )}
      </Card>
    </Card>
  );
};

export default DisclaimerPageView;
