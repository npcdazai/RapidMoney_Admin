import React, { useState } from "react";
import { Form, Input, Button, Card, Row, Col } from "antd";
import PageHeader from "../../../components/pageHeader";
import HeaderPageView from "../pages-view/HeaderViewPage";
// import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import MenuSortable from "../../../components/header-draggable/MenuSortable";
import StructuredDataSection from "../../../components/StructuredDataSection";


const HeaderPageForm = ({ mode, formFor = {}, editLayout, title }) => {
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
        <HeaderPageView data={data} />
      </>
    );
  }

  return (
    <>
      <PageHeader title={title} />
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
            {/* Menu Section */}
            <Card title="Menu" size="small" type="inner">
              <MenuSortable data={data} form={form} setData={setData}/>
              {/* <Form.List name={['header', 'menus']}>
                {(fields, { add, remove }) => (
                  <div
                    style={{
                      display: "flex",
                      gap: 30,
                      flexDirection: "column",
                    }}
                  >
                    <Row gutter={[16, 16]}>
                      {fields.map((field, index) => (
                        <Col span={24} key={field.key}>
                          <Card
                            size="small"
                            title={`Item ${index + 1}`}
                            key={field.key}
                            type="inner"
                            extra={
                              <MinusCircleOutlined
                                onClick={() => {
                                  remove(field.name);
                                }}
                                style={{
                                  color: "#ff4d4f",
                                  fontSize: 16,
                                  cursor: "pointer",
                                }}
                              />
                            }
                          >
                            <Row gutter={16} style={{ margin: 0 }}>
                              <Col span={12}>
                                <Form.Item
                                  label="Item Name"
                                  name={[field.name, "item_name"]}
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
                                  label="Item Type"
                                  name={[field.name, "item_type"]}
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
                                        value: "link",
                                        label: "Link",
                                      },
                                      {
                                        value: "dropdown",
                                        label: "Dropdown",
                                      },
                                    ]}
                                  />
                                </Form.Item>
                              </Col>
                              <Form.Item
                                shouldUpdate={(prevValues, currentValues) =>
                                  prevValues.header?.menus?.[index]?.item_type !== currentValues.header?.menus?.[index]?.item_type
                                }

                                noStyle
                              //   dependencies={["item_type"]}
                              >
                                {({ getFieldValue }) => {
                                  let type = getFieldValue([
                                    "header",
                                    "menus",
                                    index,
                                    "item_type",
                                  ]);

                                  return (
                                    <>
                                      {type === "link" && (
                                        <>
                                          <Col span={12}>
                                            <Form.Item
                                              label={"Select Link Type"}
                                              name={[field.name, "link_type"]}
                                              style={{marginBottom:6}}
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
                                          <Col span={12}>
                                            <Form.Item
                                              shouldUpdate={(prevValues, currentValues) =>
                                                prevValues.header?.menus?.[index]?.link_type !== currentValues.header?.menus?.[index]?.link_type
                                              }
                                              noStyle
                                            >
                                              {({ getFieldValue }) => {
                                                const linkType = getFieldValue([
                                                  "header",
                                                  "menus",
                                                  index,
                                                  "link_type",
                                                ]);
                                                return (
                                                  <>
                                                    {linkType === "external" && (
                                                      <Form.Item
                                                        label={"Link Url"}
                                                        name={[field.name, "redirect_path"]}
                                                        style={{ marginBottom: 0 }}
                                                      >
                                                        <Input />
                                                      </Form.Item>
                                                    )}
                                                    {linkType === "internal" && (
                                                      <Form.Item
                                                        label={"Link Url"}
                                                        name={[field.name, "redirect_path"]}
                                                        style={{ marginBottom: 0 }}
                                                      >
                                                        <Input addonBefore={process.env.REACT_APP_CUSTOMER_SITE_URL} />
                                                      </Form.Item>
                                                    )}
                                                  </>
                                                );
                                              }}
                                            </Form.Item>
                                          </Col>
                                        </>
                                      )}
                                      {type === "dropdown" && (
                                        <>

                                          <Form.List name={[field.name, "options"]} >
                                            {(innerfields, { add, remove }) => (
                                              <>
                                                {innerfields.map((innerfield, indexNew) => (
                                                  <Row style={{ margin: 0 }} gutter={12} key={innerfield.key}>
                                                    <Col span={6}>
                                                      <Form.Item
                                                        label={indexNew === 0 ? "Label" : ""}
                                                        name={[innerfield.name, "label"]}
                                                        rules={[{ required: true, message: "This field is required" }]}
                                                      >
                                                        <Input />
                                                      </Form.Item>
                                                    </Col>
                                                    <Col span={4}>
                                                      <Form.Item
                                                        label={indexNew === 0 ? "Link Type" : ""}
                                                        name={[innerfield.name, "link_type"]}
                                                      >
                                                        <Select
                                                          options={[
                                                            { value: "internal", label: "Internal" },
                                                            { value: "external", label: "External" },
                                                          ]}
                                                        />
                                                      </Form.Item>
                                                    </Col>
                                                    <Col span={12}>
                                                      <Form.Item
                                                        shouldUpdate={(prev, curr) =>
                                                          prev.header?.menus?.[index]?.options?.[indexNew]?.link_type !==
                                                          curr.header?.menus?.[index]?.options?.[indexNew]?.link_type
                                                        }
                                                        noStyle
                                                      >
                                                        {({ getFieldValue }) => {
                                                          const type = getFieldValue([
                                                            "header",
                                                            "menus",
                                                            index,
                                                            "options",
                                                            indexNew,
                                                            "link_type",
                                                          ]);
                                                          return (
                                                            <>
                                                              {type === "external" && (
                                                                <Form.Item
                                                                  label={indexNew === 0 ? "Link Url" : ""}
                                                                  name={[innerfield.name, "url"]}
                                                                >
                                                                  <Input />
                                                                </Form.Item>
                                                              )}
                                                              {type === "internal" && (
                                                                <Form.Item
                                                                  label={indexNew === 0 ? "Link Url" : ""}
                                                                  name={[innerfield.name, "url"]}
                                                                >
                                                                  <Input addonBefore={process.env.REACT_APP_CUSTOMER_SITE_URL} />
                                                                </Form.Item>
                                                              )}
                                                            </>
                                                          );
                                                        }}
                                                      </Form.Item>
                                                    </Col>
                                                    <Col span={2}>
                                                      <div
                                                        style={{
                                                          marginTop: indexNew === 0 ? 36 : 4,
                                                          display: "flex",
                                                          justifyContent: "center",
                                                        }}
                                                      >
                                                        <MinusCircleOutlined onClick={() => remove(innerfield.name)} />
                                                      </div>
                                                    </Col>
                                                  </Row>
                                                ))}
                                                <Col span={24}>
                                                  <Form.Item>
                                                    <Button
                                                      type="dashed"
                                                      onClick={() => add()}
                                                      block
                                                      icon={<PlusOutlined />}
                                                    >
                                                      Add Options
                                                    </Button>
                                                  </Form.Item>
                                                </Col>
                                              </>
                                            )}
                                          </Form.List>
                                        </>
                                      )}
                                    </>
                                  );
                                }}
                              </Form.Item>

                            </Row>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                    {fields.length < 6 && (
                      <Form.Item style={{marginBottom : 0}}>
                        <Button
                          type="dashed"
                          onClick={() => add()}
                          block
                          icon={<PlusOutlined />}
                        >
                          Add Header Item
                        </Button>
                      </Form.Item>
                    )}
                  </div>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* CTA Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="CTA" type="inner" size="small">
              {/* <Form.Item label="Apply Link" name={["header", "cta", "applyLink"]}> <Input /> </Form.Item> */}
              <Form.Item label="Apply Label" name={["header", "cta", "applyLabel"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Download Label" name={["header", "cta", "downloadLabel"]} style={{marginBottom : 0}}>
                <Input />
              </Form.Item>
              {/* <Form.Item label="Download Android" name={["header", "cta", "download", "android"]}> <Input /> </Form.Item> */}
            </Card>
          </Col>

          <Col span={24} style={{ marginBottom: 30 }}>
            <StructuredDataSection />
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

export default HeaderPageForm; 
