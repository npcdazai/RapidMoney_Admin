import React from "react";
import { Form, Input, Upload } from "antd";
import SortDraggableList from "../SortDraggableList";
import UploadUtils from "../../utilities/uploadUtils";

const LifeAtRapidMoneyFeaturesSortable = ({ setData, form }) => {
  const renderFeatureContent = (field) => (
    <div>
      <Form.Item
        label="Text"
        name={[field.name, "text"]}
        tooltip="Add br Tag for line break ex. Rapid<br/>Money"
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Icon"
        name={[field.name, "icon"]}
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
      formField={["lifeAtRapidMoney", "features"]}
      addContent={true}
      showRemoveOption={true}
      cardTitle="Features"
      span={8}
    />
  );
};

export default LifeAtRapidMoneyFeaturesSortable;
