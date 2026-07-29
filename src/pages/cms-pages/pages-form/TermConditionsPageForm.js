import React, { useRef, useState } from "react";
import { Form, Input, Button, Card, Row, Col } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PageHeader from "../../../components/pageHeader";
import TermConditionsPageView from "../pages-view/TermConditionsPageView";
import ReactQuill from "react-quill-new";
import UploadUtils from "../../../utilities/uploadUtils";
import reactQuillModules from "../../../utilities/reactQuillModules";

const TermConditionsPageForm = ({ mode, formFor = {}, editLayout, title }) => {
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
        <TermConditionsPageView data={formFor} />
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
        {/* Main Info Card */}
        <Card title="Terms & Conditions" style={{ marginBottom: 24 }} size="small" type="inner">
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item label="Heading" name={["termConditionSection","heading"]}>
                <Input placeholder="Enter heading" />
              </Form.Item>
            </Col>
            {/* <Col span={24}>
              <Form.Item label="Last Updated" name={["lastUpdated"]} style={{ marginBottom: 0 }}>
                <Input placeholder="Enter last updated date" />
              </Form.Item>
            </Col> */}
          </Row>
        </Card>

        {/* Dynamic Sections */}
        <Card title="Sections" style={{ marginBottom: 24 }} size="small" type="inner">
          <Form.List name={["termConditionSection","sections"]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField },index) => (
                  <Card
                    key={key}
                    type="inner"
                    title={`Section ${index + 1}`}
                    style={{ marginBottom: 16 }}
                    extra={
                      <MinusCircleOutlined
                        onClick={() => remove(name)}
                        style={{ color: "#ff4d4f", fontSize: 18, cursor: "pointer" }}
                      />
                    }
                    size="small"
                  >
                    <Row gutter={16}>
                      <Col span={24}>
                        <Form.Item
                          label="Title"
                          name={[name, "title"]}
                          {...restField}
                        >
                          <Input placeholder="Enter section title" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          label="Content"
                          name={[name, "content"]}
                          {...restField}
                          valuePropName="value"
                          getValueFromEvent={content => content}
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

        {/* SEO Section */}
        <Col span={24} style={{ marginBottom: 30 }}>
          <SearchEngineListingSection />
        </Col>

        {/* Submit Button */}
        <Form.Item style={{ textAlign: "right" }}>
          <Button type="primary" htmlType="submit">
            Update Page
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default TermConditionsPageForm;
