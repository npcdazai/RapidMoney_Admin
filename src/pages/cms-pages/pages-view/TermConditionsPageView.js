import React from "react";
import { Card, Typography, Collapse } from "antd";
import { CaretRightOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

const TermConditionsPageView = ({ data }) => {
  if (!data || !data.pageData || !data.pageData.termConditionSection) return null;

  const {
    heading,
    sections = [],
  } = data.pageData.termConditionSection;

  return (
    <Card
      title="Terms & Conditions Section"
      style={{ marginBottom: 24 }}
      size="small"
      type="inner"
    >
      <Paragraph>
        <b>Heading: </b>
        {heading || "Terms & Conditions"}
      </Paragraph>


      <Card
        title="Terms & Conditions Details"
        style={{ borderRadius: 8 }}
        size="small"
        type="inner"
      >
        <Collapse
          size="small"
          bordered={false}
          defaultActiveKey={0}
          expandIcon={({ isActive }) => (
            <CaretRightOutlined rotate={isActive ? 90 : 0} />
          )}
        >
          {sections.map((section, index) => (
            <Panel
              header={<Title level={5}>{section.title}</Title>}
              key={index}
            >
              <div
                dangerouslySetInnerHTML={{ __html: section.content }}
              />
            </Panel>
          ))}
        </Collapse>
      </Card>
    </Card>
  );
};

export default TermConditionsPageView;
