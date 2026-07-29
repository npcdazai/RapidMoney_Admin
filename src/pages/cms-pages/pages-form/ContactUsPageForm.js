import React, { useState } from "react";
import { Form, Input, Button, Card, Upload, Row, Col } from "antd";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PageHeader from "../../../components/pageHeader";
import ContactUsPageView from "../pages-view/ContactUsPageView";
import UploadUtils from "../../../utilities/uploadUtils";

const { TextArea } = Input;

const ContactUsPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(
          values.seoSetting.feature_image
        );
      }
      if (values.contactSection?.contact_image) {
        values.contactSection.contact_image = UploadUtils.processUploadImage(
          values.contactSection.contact_image
        );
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
      console.log(error);
      setLoading(false);
    }
  };

  if (mode === "View") {
    return (
      <>
        <PageHeader title={`${title?.replace("-", " ")} Page`} />
        <ContactUsPageView data={data} />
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
        <Row gutter={16}>
          {/* Hero Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Contact Us" size="small" type="inner">
              <Form.Item
                label="Title"
                name={["contactSection", "title"]}
                rules={[{ required: true, message: "Please enter title" }]}
              >
                <Input />
              </Form.Item>

              <Form.Item label="Subtitle" name={["contactSection", "subtitle"]}>
                <Input />
              </Form.Item>

              <Form.Item label="Address" name={["contactSection", "address"]}>
                <TextArea rows={3} />
              </Form.Item>

              <Form.Item label="Phone" name={["contactSection", "phone"]}>
                <Input />
              </Form.Item>

              <Form.Item label="Email" name={["contactSection", "email"]}>
                <Input />
              </Form.Item>

              <Form.Item
                label="Image"
                name={["contactSection", "contact_image"]}
                {...UploadUtils.formItemProps}
                style={{ marginBottom: 0 }}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Card>
          </Col>
          <Col span={24} style={{ marginBottom: 30 }}>
            <SearchEngineListingSection />
          </Col>

          <Col span={24} style={{ marginBottom: 30 }}>
            <Form.Item style={{ textAlign: "right" }}>
              <Button type="primary" htmlType="submit">
                Update Page
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </>
  );
};

export default ContactUsPageForm;
