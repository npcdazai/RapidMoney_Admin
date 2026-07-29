import React from "react";
import { Form, Input, Row, Col } from "antd";
import SortDraggableList from "../SortDraggableList";

const JobOpeningSortable = ({ setData, form }) => {
    const renderFeatureContent = (field) => (
        <div>
            <Row gutter={16}>
                <Col span={24}>
                    <Form.Item
                        label="Job Title"
                        name={[field.name, "title"]}

                    >
                        <Input placeholder="e.g. Frontend Developer" />
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <Form.Item
                        label="Experience"
                        name={[field.name, "experience"]}

                    >
                        <Input placeholder="e.g. 2+ Years" />
                    </Form.Item>
                </Col>

            </Row>
        </div>
    );

    return (
        <SortDraggableList
            renderContent={renderFeatureContent}
            setData={setData}
            form={form}
            formField={["jobOpenings", "jobs"]}
            addContent={true}
            showRemoveOption={true}
            cardTitle="Job Opening"
            span={8}
        />
    );
};

export default JobOpeningSortable;
