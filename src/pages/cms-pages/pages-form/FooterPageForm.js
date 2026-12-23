import React, { useState } from "react";
import { Form, Input, Button, Card, Row, Col } from "antd";
import PageHeader from "../../../components/pageHeader";
// import {
//   MinusCircleOutlined,
//   PlusOutlined,
// } from "@ant-design/icons";
import FooterPageView from "../pages-view/FooterPageView";
import FooterCompanySortable from "../../../components/footer-draggable/FooterCompanySortable";
import FooterCopyRightSortable from "../../../components/footer-draggable/FooterCopyRightSortable";
import FooterProductSortable from "../../../components/footer-draggable/FooterProductSortable";
import FooterBureauDisputesSortable from "../../../components/footer-draggable/FooterBureauDisputesSortable";
import StructuredDataSection from "../../../components/StructuredDataSection";


const FooterPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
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
        <FooterPageView data={data} />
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
        {/* Company Info Section */}
        <Row gutter={16}>
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card size="small" title="Social media Link" type="inner">
              <Form.Item
                label="Linkdin Link"
                name={["social_link", "linkdin_link"]}
                rules={[
                  {
                    required: true,
                    message: "This field is required",
                  },
                ]}
              >
                <Input placeholder="https://..." />
              </Form.Item>

              <Form.Item
                label="Twitter Link"
                name={["social_link", "twitter_link"]}
                rules={[
                  {
                    required: true,
                    message: "This field is required",
                  },
                ]}
              >
                <Input placeholder="https://..." />
              </Form.Item>

              <Form.Item
                label="Youtube Link"
                name={["social_link", "youtube_link"]}
                rules={[
                  {
                    required: true,
                    message: "This field is required",
                  },
                ]}
              >
                <Input placeholder="https://..." />
              </Form.Item>
              <Form.Item
                label="Instagram Link"
                name={["social_link", "instagram_link"]}
                rules={[
                  {
                    required: true,
                    message: "This field is required",
                  },
                ]}
              >
                <Input placeholder="https://..." />
              </Form.Item>
              <Form.Item
                label="Facebook Link"
                name={["social_link", "facebook_link"]}
                rules={[
                  {
                    required: true,
                    message: "This field is required",
                  },
                ]}
              >
                <Input placeholder="https://..." />
              </Form.Item>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Rating"
                    name={["social_link", "google_link", "rating"]}
                    rules={[
                      { required: true, message: "Please enter rating" },
                      {
                        pattern: /^[0-5](\.\d{1,2})?$/,
                        message: "Rating must be between 0 and 5 (e.g., 4.5)",
                      },
                    ]}
                    style={{ marginBottom: 0 }}
                  >
                    <Input placeholder="e.g., 4.8" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Google URL"
                    name={["social_link", "google_link", "url"]}
                    rules={[
                      { required: true, message: "Please enter Google URL" },
                      { type: "url", message: "Please enter a valid URL" },
                    ]}
                    style={{ marginBottom: 0 }}
                  >
                    <Input placeholder="https://..." />
                  </Form.Item>
                </Col>
              </Row>

            </Card>
          </Col>

          {/* Company Link */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card size="small" title="Company Links" type="inner">
              <FooterCompanySortable  setData={setData} form={form} />
              {/* <Form.List name="company_links">
                {(fields, { add, remove }) => (
                  <div
                    style={{
                      display: "flex",
                      gap: 30,
                      flexDirection: "column",
                    }}
                  >
              
                    <Row gutter={[12, 12]}>
                      {fields.map((field, index) => (
                        <Col span={12}>
                          <Card
                            size="small"
                            title={`Link ${index + 1}`}
                            key={field.key}
                            extra={
                              <MinusCircleOutlined
                                onClick={() => {
                                  remove(field.name);
                                }}
                              />
                            }
                          >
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

                            <Form.Item
                              label="Select Link Type"
                              name={[field.name, "link_type"]}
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
                            <Form.Item
                              shouldUpdate={(prev, curr) =>
                                prev.company_links?.[index]?.link_type !==
                                curr.company_links?.[index]?.link_type
                              }
                              noStyle
                            >

                              {({ getFieldValue }) => {
                                let type = getFieldValue([
                                  "company_links",
                                  index,
                                  "link_type",
                                ]);
                                console.log(type);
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
                                        style={{ marginBottom: 0 }}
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
                                          style={{ marginBottom: 0 }}
                                        >
                                        
                                          <Input />
                                        </Form.Item>
                                      </>
                                    )}
                                  </>
                                );
                              }}
                            </Form.Item>
                          </Card>
                        </Col>
                      ))}
                    </Row>

         
                    <Form.Item style={{ marginBottom: 0 }}>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                      >
                        Add Company Links
                      </Button>
                    </Form.Item>
                  </div>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* Product Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card size="small" title="Product Links" type="inner">
              <FooterProductSortable setData={setData} form={form} />
              {/* <Form.List name="product_links">
                {(fields, { add, remove }) => (
                  <div
                    style={{
                      display: "flex",
                      gap: 30,
                      flexDirection: "column",
                    }}
                  >
                    <Row gutter={[12, 12]}>
                      {fields.map((field, index) => (
                        <Col span={12} style={{ height: "100%" }}>
                          <Card
                            size="small"
                            title={`Link ${index + 1}`}
                            key={field.key}
                            extra={
                              <MinusCircleOutlined
                                onClick={() => {
                                  remove(field.name);
                                }}
                              />
                            }
                            style={{ height: "100%" }}
                          >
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

                            <Form.Item
                              label="Select Link Type"
                              name={[field.name, "link_type"]}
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
                            <Form.Item
                              shouldUpdate={(prev, curr) =>
                                prev.product_links?.[index]?.link_type !==
                                curr.product_links?.[index]?.link_type
                              }
                              noStyle
                            >

                              {({ getFieldValue }) => {
                                let type = getFieldValue([
                                  "product_links",
                                  index,
                                  "link_type",
                                ]);
                                console.log(type);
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
                                        style={{ marginBottom: 0 }}
                                      >
                                        <Input addonBefore={process.env.REACT_APP_CUSTOMER_SITE_URL} />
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
                                          style={{ marginBottom: 0 }}
                                        >
                                          <Input addonBefore={process.env.REACT_APP_CUSTOMER_SITE_URL} />
                                        </Form.Item>
                                      </>
                                    )}
                                  </>
                                );
                              }}
                            </Form.Item>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                    <Form.Item style={{ marginBottom: 0 }}>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                      >
                        Add Product Links
                      </Button>
                    </Form.Item>
                  </div>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* Bureau Disputes Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card size="small" title="Bureau Disputes Links" type="inner">
              <FooterBureauDisputesSortable setData={setData} form={form} />
            </Card>
          </Col>

          {/* Support Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Support Section" size="small" type="inner">
              <Row gutter={16}>
                {/* <Col span={12}>
                  <Form.Item
                    label="Title"
                    name={["support", "title"]}
                    rules={[{ required: true, message: "Please enter support title" }]}
                  >
                    <Input placeholder="e.g., Support" />
                  </Form.Item>
                </Col> */}
                <Col span={24}>
                  <Form.Item
                    label="Description"
                    name={["support", "description"]}
                    rules={[{ required: true, message: "Please enter support description" }]}
                  >
                    <Input placeholder="add description" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Support Email"
                    name={["support", "email"]}
                    rules={[
                      { required: true, message: "Please enter email" },
                      { type: "email", message: "Enter a valid email" },
                    ]}
                    style={{ marginBottom: 0 }}
                  >
                    <Input placeholder="e.g., support@rapidmoney.in" />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Copy Right Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card size="small" title="Copy Right" type="inner">
              <Form.Item
                label="Copy Right Description"
                name={["copyright", "description"]}
                rules={[{ required: true, message: "Please enter support description" }]}
              >
                <Input placeholder="add description" />
              </Form.Item>
              <FooterCopyRightSortable setData={setData} form={form} />
              {/* <Form.List name={["copyright", "copyright_links"]}>
                {(fields, { add, remove }) => (
                  <div
                    style={{
                      display: "flex",
                      gap: 30,
                      flexDirection: "column",
                    }}
                  >
                    <Row gutter={[12, 12]}>
                      {fields.map((field, index) => (
                        <Col span={12}>
                          <Card
                            size="small"
                            title={`Link ${index + 1}`}
                            key={field.key}
                            extra={
                              <MinusCircleOutlined
                                onClick={() => {
                                  remove(field.name);
                                }}
                              />
                            }
                          >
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

                            <Form.Item
                              label="Select Link Type"
                              name={[field.name, "link_type"]}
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
                            <Form.Item
                              shouldUpdate={(prevValues, currentValues) =>
                                prevValues.copyright?.copyright_links?.[index]?.link_type !==
                                currentValues.copyright?.copyright_links?.[index]?.link_type
                              }
                              noStyle
                            >
                              {({ getFieldValue }) => {
                                let type = getFieldValue([
                                  "copyright",
                                  "copyright_links",
                                  index,
                                  "link_type",
                                ]);
                                // console.log(type);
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
                          </Card>
                        </Col>
                      ))}
                    </Row>
                    <Form.Item style={{ marginBottom: 0 }}>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                      >
                        Add Copy Right Links
                      </Button>
                    </Form.Item>
                  </div>
                )}
              </Form.List> */}
            </Card>
          </Col>


          <Col span={24} style={{ marginBottom: 30 }}>
            <StructuredDataSection />
          </Col>

          {/* Submit */}
          <Col span={24}>
            <Form.Item style={{ textAlign: "right" }}>
              <Button type="primary" htmlType="submit">
                Update Page
              </Button>
            </Form.Item>
          </Col >
        </Row>
      </Form>
    </>
  );
};

export default FooterPageForm;
