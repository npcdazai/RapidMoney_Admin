import React from "react";
import { Form, Input, Upload } from "antd";
import SortDraggableList from "../SortDraggableList";
import UploadUtils from "../../utilities/uploadUtils";

const PersonalStatSortable = ({ setData, form }) => {
    const renderFeatureContent = (field) => (
        <div>
            <Form.Item
                label="Icon"
                name={[field.name, "icon"]}

                {...UploadUtils.formItemProps}
            >
                <Upload {...UploadUtils.buttonPreviewProps}>
                    <UploadUtils.CardContent />
                </Upload>
            </Form.Item>
            <Form.Item
                label="Value"
                name={[field.name, "value"]}

            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Label"
                name={[field.name, "label"]}

                style={{ marginBottom: 0 }}
            >
                <Input />
            </Form.Item>
        </div>
    );

    return (
        <SortDraggableList
            renderContent={renderFeatureContent}
            setData={setData}
            form={form}
            formField={["personalLoanSection", "stats"]}
            addContent={true}
            showRemoveOption={true}
            cardTitle="Features"
            span={8}
        />
    );
};

export default PersonalStatSortable;
