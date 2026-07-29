import React from "react";
import { Form, Input, Row, Select, Col } from "antd";
import SortDraggableList from "../SortDraggableList";

const FooterCopyRightSortable = ({ setData, form }) => {
  const renderLinkContent = (field, index) => (
    <Row style={{ margin: 0, width: "100%" }} gutter={16}>
      <Col span={12}>
        <Form.Item
          label="Link Name"
          name={[field.name, "link_name"]}
          rules={[
            {
              required: true,
              message: "This field is required",
            },
          ]}
        >
          <Input />
        </Form.Item>
      </Col>

      <Col span={12}>
        <Form.Item
          label="Select Link Type"
          name={[field.name, "link_type"]}
          rules={[
            {
              required: true,
              message: "This field is required",
            },
          ]}
        >
          <Select
            options={[
              {
                value: "internal",
                label: "Internal",
              },
              {
                value: "external",
                label: "External",
              },
            ]}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.copyright_links?.[index]?.link_type !==
            currentValues.copyright_links?.[index]?.link_type
          }
          noStyle
        >
          {({ getFieldValue }) => {
            let type = getFieldValue(["copyright_links", index, "link_type"]);

            return (
              <>
                {type === "external" && (
                  <Form.Item
                    label="Link Url"
                    name={[field.name, "redirect_path"]}
                    rules={[
                      {
                        required: true,
                        message: "This field is required",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                )}
                {type === "internal" && (
                  <>
                    <Form.Item
                      label="Link Url"
                      name={[field.name, "redirect_path"]}
                      rules={[
                        {
                          required: true,
                          message: "This field is required",
                        },
                      ]}
                    >
                      <Input />
                    </Form.Item>
                  </>
                )}
              </>
            );
          }}
        </Form.Item>
      </Col>
    </Row>
  );

  return (
    <SortDraggableList
      renderContent={renderLinkContent}
      setData={setData}
      form={form}
      formField={["copyright", "copyright_links"]}
      addContent={true}
      showRemoveOption={true}
      cardTitle="Copyright Link"
    />
  );
};

export default FooterCopyRightSortable;
