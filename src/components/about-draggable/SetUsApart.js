import React from "react";
import { Form, Input, Upload } from "antd";
import SortDraggableList from "../SortDraggableList";
import UploadUtils from "../../utilities/uploadUtils";

const { TextArea } = Input;

const SetUsApart = ({ setData, form }) => {
    const renderFeatureContent = (field) => (
        <div>
            <Form.Item
                label="Image"
                name={[field.name, "image"]}
                // {...restField}
                {...UploadUtils.formItemProps}
            >
                <Upload {...UploadUtils.buttonPreviewProps}>
                    <UploadUtils.CardContent />
                </Upload>
            </Form.Item>

            <Form.Item
                label="Image Title"
                name={[field.name, "title"]}
            // {...restField}
            >
                <Input placeholder="Optional" />
            </Form.Item>

            <Form.Item
                label="Description"
                name={[field.name, "description"]}
                // {...restField}
                style={{ marginBottom: 0 }}
            >
                <TextArea rows={3} placeholder="Optional" />
            </Form.Item>
        </div>
    );

    return (
        <SortDraggableList
            renderContent={renderFeatureContent}
            setData={setData}
            form={form}
            formField={["setUsApart", "cards"]}
            addContent={true}
            showRemoveOption={true}
            cardTitle="Set Us Apart Card"
            span={8}
        />
    );
};

export default SetUsApart;
