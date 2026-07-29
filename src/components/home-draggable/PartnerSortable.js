import React from "react";
import { Form, Input, Upload} from "antd";
import SortDraggableList from "../SortDraggableList";
import UploadUtils from "../../utilities/uploadUtils";

const PartnerSortable = ({ setData, form }) => {
    const renderFeatureContent = (field) => (
        <div>
            <Form.Item
                label="Logo"
                name={[field.name, "logo"]}
                
                {...UploadUtils.formItemProps}
            >
                <Upload {...UploadUtils.buttonPreviewProps}>
                    <UploadUtils.CardContent />
                </Upload>
            </Form.Item>
            <Form.Item
                label="Description"
                name={[field.name, "description"]}
                
            >
                <Input.TextArea rows={2} />
            </Form.Item>
            <Form.Item
                label="Link"
                name={[field.name, "link"]}
                
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Button Label"
                name={[field.name, "buttonLabel"]}
                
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
            formField={["partnerSection", "partners"]}
            addContent={true}
            showRemoveOption={true}
            cardTitle="Partner Section"
        />
    );
};

export default PartnerSortable;
