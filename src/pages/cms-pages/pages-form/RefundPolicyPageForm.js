import React, { useRef, useState } from "react";
import { Form, Input, Button, Card, Row, Col } from "antd";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";
import PageHeader from "../../../components/pageHeader";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import ReactQuill from "react-quill-new";
import UploadUtils from "../../../utilities/uploadUtils";
import reactQuillModules from "../../../utilities/reactQuillModules";
import RefundPolicyView from "../pages-view/RefundPolicyView";



const RefundPolicyPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);
  const quillRef = useRef(null);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
      }

      // const updatedData = JSON.parse(
      //   JSON.stringify(data).replace(/http:\/\/192\.168\.1\.32/g, 'http://192.168.1.119')
      // );


      // console.log(updatedData, "updatedData");

      // setData(updatedData);
      // await editLayout(updatedData);

      setData(data);
      await editLayout(values);
      setLoading(false);
    } catch (error) {
      console.log(error)
      setLoading(false);
    }
  }

  if (mode === "View") {
    return (
      <>
        <PageHeader title={`${title?.replace("-", " ")} Page`} />
        <RefundPolicyView data={formFor} />
      </>
    );
  }

  return (
    <>
      <PageHeader title={`${title?.replace("-", " ")} Page`} />
      <Form
        form={form}
        layout="vertical"
        initialValues={data}
        onFinish={(values) => handleSubmit(values)}
        disabled={mode === "View"}
        loading={loading}
      >
        {/* Main Title and Description */}
        <Card title="Refund Policy Page Details" style={{ marginBottom: 24 }} size="small" type="inner">
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item label="Page Title" name={["refundPolicySection", "title"]}>
                <Input placeholder="Enter page title" />
              </Form.Item>
            </Col>
            {/* <Col span={24}>
              <Form.Item label="Intro Text" name={["intro", "text"]} style={{ marginBottom: 0 }}>
                <TextArea rows={3} placeholder="Enter short introduction" />
              </Form.Item>
            </Col> */}
          </Row>
        </Card>
        <Card title="Refund Policy Sections" style={{ marginBottom: 24 }} type="inner" size="small">
          {/* <Form.List name={["refundPolicySection", "sections"]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <Card
                    key={field.key}
                    type="inner"
                    size="small"
                    title={`Section ${index + 1}`}
                    style={{ marginBottom: 16 }}
                    extra={
                      <MinusCircleOutlined
                        onClick={() => remove(field.name)}
                        style={{ color: "#ff4d4f", fontSize: 18 }}
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={24}>
                        <Form.Item
                          label="Section Title"
                          name={[field.name, "title"]}
                          fieldKey={[field.fieldKey, "title"]}
                        >
                          <Input placeholder="Enter section title" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          label="Section Description"
                          name={[field.name, "description"]}
                          fieldKey={[field.fieldKey, "description"]}
                          valuePropName="value"
                          getValueFromEvent={(content) => content}
                          style={{ marginBottom: 0 }}
                        >
                          <ReactQuill
                            theme="snow"
                            ref={quillRef}
                            modules={reactQuillModules}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item style={{ marginBottom: 0 }}>
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    icon={<PlusOutlined />}
                    block
                  >
                    Add Section
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List> */}
          <Form.List name={["refundPolicySection", "sections"]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => (
                  <Card
                    key={key}
                    type="inner"
                    size="small"
                    title={`Section ${index + 1}`}
                    style={{ marginBottom: 16 }}
                    extra={
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        style={{ color: "#ff4d4f", fontSize: 18 }}
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          label="Section Title"
                          name={[name, "title"]}
                        >
                          <Input placeholder="Enter section title" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          label="Section Description"
                          name={[name, "description"]}
                          valuePropName="value"
                          getValueFromEvent={(content) => content}
                          style={{ marginBottom: 0 }}
                        >
                          <ReactQuill
                            theme="snow"
                            ref={quillRef}
                            modules={reactQuillModules}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item style={{ marginBottom: 0 }}>
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    icon={<PlusOutlined />}
                    block
                  >
                    Add Section
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>

        </Card>

        <Col span={24} style={{ marginBottom: 30 }}>
          <SearchEngineListingSection />
        </Col>

        {/* Submit */}
        <Form.Item style={{ textAlign: "right" }}>
          <Button type="primary" htmlType="submit">
            Update Page
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default RefundPolicyPageForm;
