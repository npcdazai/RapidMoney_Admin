import React, { useState } from "react";
import { Form, Input, Button, Card, Upload, Row, Col } from "antd";
import UploadUtils from "../../../utilities/uploadUtils";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PartnerPageView from "../pages-view/PartnerPageView";
import PageHeader from "../../../components/pageHeader";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
// const { TextArea } = Input;

const PartnerPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      // SEO Setting Image
      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
      }

      // Partners
      if (values.partners && values.partners.length) {
        values.partners = await Promise.all(
          values.partners.map(async (partner) => {
            const updatedPartner = { ...partner };

            // Process logo image
            if (updatedPartner.logo) {
              updatedPartner.logo = UploadUtils.processUploadImage(updatedPartner.logo);
            }

            // Transform office fields (like registeredOffice, delhiOffice, etc.)
            Object.entries(updatedPartner).forEach(([key, value]) => {
              if (key.toLowerCase().includes("office") && typeof value === "object") {
                const transformedOffice = {};

                Object.entries(value).forEach(([fieldKey, fieldValue]) => {
                  transformedOffice[fieldKey] = {
                    ...fieldValue,
                    key: fieldKey,
                  };
                });

                updatedPartner[key] = transformedOffice;
              }
            });

            return updatedPartner;
          })
        );
      }

      // Promo Section Image
      // if (values.promoSection?.image) {
      //   values.promoSection.image = UploadUtils.processUploadImage(values.promoSection.image);
      // }

      // const updatedData = JSON.parse(
      //   JSON.stringify(data).replace(/http:\/\/192\.168\.1\.32/g, 'http://192.168.1.119')
      // );


      // console.log(updatedData, "updatedData");

      // setData(updatedData);
      // await editLayout(updatedData);

      // console.log(values);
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
        <PartnerPageView data={formFor} />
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

          {/* <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Lending Partner" type="inner" size="small">
              <Form.Item
                label="Title"
                name={["lendingPartner", "title"]}
                rules={[{ required: true, message: "Please enter title" }]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="Image"
                name={["lendingPartner", "image"]}
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>

              <Form.List name={["lendingPartner", "offices"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <Card
                        key={key}
                        type="inner"
                        title={`Office ${key + 1}`}
                        style={{ marginBottom: 24 }}
                        extra={
                          <MinusCircleOutlined
                            onClick={() => remove(name)}
                            style={{ color: "#ff4d4f", fontSize: 18 }}
                          />
                        }
                        size="small"
                      >
                        <Form.Item
                          label="Office Title"
                          name={[name, "title"]}
                          {...restField}
                        >
                          <Input placeholder="e.g., Add Office" />
                        </Form.Item>

                        <Form.Item
                          label="Address"
                          name={[name, "address"]}
                          {...restField}
                        >
                          <TextArea rows={3} />
                        </Form.Item>

                        <Form.List name={[name, "contacts"]}>
                          {(contactFields, { add: addContact, remove: removeContact }) => (
                            <>
                              {contactFields.map(({ key: cKey, name: cName, ...cRestField }) => (
                                <div
                                  key={cKey}
                                  align="baseline"
                                  style={{ display: "flex", marginBottom: 8, gap: 10 }}
                                >
                                  <Form.Item
                                    name={[cName, "type"]}
                                    label="Type"
                                    {...cRestField}
                                  >
                                    <Input placeholder="email, phone, website..." />
                                  </Form.Item>
                                  <Form.Item
                                    name={[cName, "value"]}
                                    label="Value"
                                    {...cRestField}
                                  >
                                    <Input />
                                  </Form.Item>
                                  <Form.Item
                                    name={[cName, "url"]}
                                    label="URL"
                                    {...cRestField}
                                  >
                                    <Input />
                                  </Form.Item>

                                  <MinusCircleOutlined
                                    onClick={() => removeContact(cName)}
                                    style={{ color: "#ff4d4f", fontSize: 18 }}
                                  />
                                </div>
                              ))}
                              <Form.Item>
                                <Button
                                  type="dashed"
                                  onClick={() => addContact()}
                                  icon={<PlusOutlined />}
                                  block
                                >
                                  Add Contact
                                </Button>
                              </Form.Item>
                            </>
                          )}
                        </Form.List>
                      </Card>
                    ))}
                    <Form.Item>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        icon={<PlusOutlined />}
                        block
                      >
                        Add Office
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </Card>
          </Col> */}


          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Lending Partner Section" size="small" type="inner">
              <Form.List name="partners">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name }) => (
                      <Card
                        key={key}
                        title={`Partner ${name + 1}`}
                        style={{ marginBottom: 24 }}
                        extra={
                          <MinusCircleOutlined
                            onClick={() => remove(name)}
                            style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                          />
                        }
                        size="small"
                        type="inner"
                      >
                        {/* Partner Title */}
                        <Form.Item
                          label="Title"
                          name={[name, "title"]}
                          rules={[{ required: true, message: "Please enter title" }]}
                        >
                          <Input />
                        </Form.Item>

                        {/* Partner Logo */}
                        <Form.Item
                          label="Image"
                          name={[name, "logo"]}
                          {...UploadUtils.formItemProps}
                        >
                          <Upload {...UploadUtils.buttonPreviewProps}>
                            <UploadUtils.CardContent />
                          </Upload>
                        </Form.Item>

                        {/* Delhi Office */}
                        <Card title="Delhi Office" style={{ marginBottom: 16 }} size="small" type="inner">
                          <Row gutter={[12, 12]}>
                            <Col span={12}>
                              <Form.Item
                                label="Address Label"
                                name={[name, "delhiOffice", "address", "label"]}
                                rules={[{ required: true, message: "Please enter address label" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col span={24}>
                              <Form.Item
                                label="Address Value"
                                name={[name, "delhiOffice", "address", "value"]}
                                rules={[{ required: true, message: "Please enter address value" }]}
                              >
                                <Input.TextArea rows={2} />
                              </Form.Item>
                            </Col>

                            <Col span={12}>
                              <Form.Item
                                label="Email Label"
                                name={[name, "delhiOffice", "email", "label"]}
                                rules={[{ required: true, message: "Please enter email label" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label="Email Value"
                                name={[name, "delhiOffice", "email", "value"]}
                                rules={[{ required: true, message: "Please enter email value" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>

                            <Col span={12}>
                              <Form.Item
                                label="Phone Label"
                                name={[name, "delhiOffice", "phone", "label"]}
                                rules={[{ required: true, message: "Please enter phone label" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label="Phone Value"
                                name={[name, "delhiOffice", "phone", "value"]}
                                rules={[{ required: true, message: "Please enter phone value" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>

                            <Col span={12}>
                              <Form.Item
                                label="Website Label"
                                name={[name, "delhiOffice", "website", "label"]}
                                rules={[{ required: true, message: "Please enter website label" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label="Website Value"
                                name={[name, "delhiOffice", "website", "value"]}
                                rules={[{ required: true, message: "Please enter website value" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>

                            <Col span={12}>
                              <Form.Item
                                label="Sachet Portal Label"
                                name={[name, "delhiOffice", "sachetPortal", "label"]}
                                rules={[{ required: true, message: "Please enter sachet portal label" }]}
                                style={{ marginBottom: 4 }}
                              >
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label="Sachet Portal Value"
                                name={[name, "delhiOffice", "sachetPortal", "value"]}
                                rules={[{ required: true, message: "Please enter sachet portal link" }]}
                                 style={{ marginBottom: 4 }}
                              >
                                <Input />
                              </Form.Item>
                            </Col>
                          </Row>
                        </Card>

                        {/* Registered Office */}
                        <Card title="Registered Office" size="small" type="inner">
                          <Row gutter={[12, 12]}>
                            <Col span={12}>
                              <Form.Item
                                label="Address Label"
                                name={[name, "registeredOffice", "address", "label"]}
                                rules={[{ required: true, message: "Please enter address label" }]}
                              >
                                <Input />
                              </Form.Item>
                            </Col>
                            <Col span={24}>
                              <Form.Item
                                label="Address Value"
                                name={[name, "registeredOffice", "address", "value"]}
                                rules={[{ required: true, message: "Please enter address value" }]}
                                 style={{ marginBottom: 4 }}
                              >
                                <Input.TextArea rows={2} />
                              </Form.Item>
                            </Col>
                          </Row>
                        </Card>
                      </Card>
                    ))}

                    <Form.Item style={{marginBottom: 0}}>
                      <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                        Add Partner
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </Card>
          </Col>

          {/* <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Promo Section" size="small" type="inner">
              <Form.Item label="Title" name={["promoSection", "title"]}>
                <Input />
              </Form.Item>

              <Form.Item label="Main Image" name={["promoSection", "image"]} {...UploadUtils.formItemProps} style={{ marginBottom: 0 }}>
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Card>
          </Col> */}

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

export default PartnerPageForm; 