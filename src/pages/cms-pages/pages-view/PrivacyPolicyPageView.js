import React from "react";
import { Card, Typography, Collapse } from "antd";
import { CaretRightOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { Panel } = Collapse;

const PrivacyPolicyPageView = ({ data }) => {
    // console.log(data)
    if (!data || !data.pageData || !data.pageData.privacySection) return null;

    const { title, intro, sections = [] } = data.pageData.privacySection;

    // console.log(title)
    // console.log(intro)
    // console.log(sections)

    return (
        <Card
            title="Privacy Policy Section"
            style={{ marginBottom: 24 }}
            size="small"
            type="inner"
        >
            {title && (
                <Paragraph>
                    <b>Title:</b> {title}
                </Paragraph>
            )}

    
            {intro && (
                <div
                    style={{ marginTop: '20px', marginBottom: '30px' }}
                    dangerouslySetInnerHTML={{ __html: intro }}
                />
            )}


            <Card title="Privacy Policy Details" style={{ borderRadius: 8 }} size="small" type="inner">
                <Collapse
                    size="small"
                    bordered={false}
                    defaultActiveKey={[0]}
                    expandIcon={({ isActive }) => (
                        <CaretRightOutlined rotate={isActive ? 90 : 0} />
                    )}
                >
                    {sections && sections?.map((section, index) => (
                        <Panel header={<Title level={5}>{section.title}</Title>} key={index}>
                            <div key={index} dangerouslySetInnerHTML={{ __html: section.description }} />
                        </Panel>
                    ))}
                </Collapse>
            </Card>
        </Card>
    );
};

export default PrivacyPolicyPageView;
