import React from "react";
import { Form, Input, Upload} from "antd";
import SortDraggableList from "../SortDraggableList";
import UploadUtils from "../../utilities/uploadUtils";

const { TextArea } = Input;
const LoanStepSortable = ({ setData, form }) => {
    const renderFeatureContent = (field) => (
        <div>
        <Form.Item label="Title" name={[field.name, "title"]} >
            <Input />
        </Form.Item>

        <Form.Item label="Description" name={[field.name, "description"]} >
            <TextArea rows={3} />
        </Form.Item>

        <Form.Item
            label="Image"
            name={[field.name, "image"]}
            
            {...UploadUtils.formItemProps}
            style={{ marginBottom: 0 }}
        >
            <Upload {...UploadUtils.buttonPreviewProps}>
                <UploadUtils.CardContent />
            </Upload>
        </Form.Item>
    </div>
    );

    return (
        <SortDraggableList
            renderContent={renderFeatureContent}
            setData={setData}
            form={form}
            formField={["loanStep", "steps"]}
            addContent={true}
            showRemoveOption={true}
            cardTitle="Loan Step Section"
        />
    );
};

export default LoanStepSortable;
