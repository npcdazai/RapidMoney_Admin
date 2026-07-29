import { Card, Typography, Collapse } from "antd";
import { CaretRightOutlined } from '@ant-design/icons';

const { Paragraph } = Typography;
const { Panel } = Collapse;

const FaqPageView = ({ data }) => {
  if (!data) return null;

  const { faqSection = {} } = data;

  console.log(data)

  return (
      <Card title="FAQ Steps" style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph><b>Title:</b> {faqSection?.title}</Paragraph>

        <Collapse
          // accordion
          bordered={false}
          defaultActiveKey={0}
          expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
        >
          {faqSection && faqSection?.steps?.map((step, idx) => (
            <Panel header={step?.tabTitle || `Step ${idx + 1}`} key={`step-${idx}`}>
              <Collapse bordered={false}
                defaultActiveKey={0}
                expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
              >
                {step?.questions?.map((q, qIdx) => (
                  <Panel header={`Question ${qIdx + 1}`} key={`q-${idx}-${qIdx}`}>
                    <Paragraph><b>Question:</b> {q?.question}</Paragraph>
                    <Paragraph><b>Answer:</b> {q?.answer}</Paragraph>
                  </Panel>
                ))}
              </Collapse>
            </Panel>
          ))}
        </Collapse>
      </Card>

  );
};

export default FaqPageView; 