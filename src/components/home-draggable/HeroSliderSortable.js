import React from "react";
import { Form, Input, Upload } from "antd";
import SortDraggableList from "../SortDraggableList";
import UploadUtils from "../../utilities/uploadUtils";


const HeroSliderSortable = ({ setData, form }) => {
    const renderFeatureContent = (field) => (
        <div>
            <Form.Item
                label="Title"
                name={[field.name, "title"]}
                rules={[{ required: true, message: "Please enter a title" }]}
                
                tooltip="Add Span Tag for Green Text ex. Rapid <span>Money</span>"
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Description"
                name={[field.name, "description"]}
                rules={[{ required: true, message: "Please enter a description" }]}
                
            >
                <Input.TextArea rows={3} />
            </Form.Item>

            <Form.Item
                label="Apply Button Label"
                name={[field.name, "applyButton", "label"]}
                
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Apply Button Link"
                name={[field.name, "applyButton", "link"]}
                
            >
                <Input />
            </Form.Item>

            <Form.Item
                // label={
                //     <span>
                //         Banner Image{" "}
                //         <Popover placement="right" title="W * H" content="700 x 700">
                //             <QuestionCircleOutlined />
                //         </Popover>
                //     </span>
                // }
                name={[field.name, "swiper_image"]}
                {...UploadUtils.formItemProps}
                wrapperCol={{ span: 24 }}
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
            formField={"heroSlides"}
            addContent={true}
            showRemoveOption={true}
            cardTitle="Hero Slide"
            span = {12}
        />
    );
};

export default HeroSliderSortable;
