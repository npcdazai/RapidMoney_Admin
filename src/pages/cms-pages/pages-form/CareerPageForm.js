import React, { useState } from "react";
import { Form, Input, Button, Card, Row, Col, Upload } from "antd";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PageHeader from "../../../components/pageHeader";
import CareerPageView from "../pages-view/CareerPageView";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";
import UploadUtils from "../../../utilities/uploadUtils";
import LifeAtRapidMoneySortable from "../../../components/career-draggable/LifeAtRapidMoneySortable";
import JobOpeningSortable from "../../../components/career-draggable/JobOpeningSortable";

const CareerPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
      }

      if (values.careerHeroSection.images1) {
        values.careerHeroSection.images1 = UploadUtils.processUploadImage(values.careerHeroSection.images1)
      }
      if (values.careerHeroSection.images2) {
        values.careerHeroSection.images2 = UploadUtils.processUploadImage(values.careerHeroSection.images2)
      }
      if (values.careerHeroSection.images3) {
        values.careerHeroSection.images3 = UploadUtils.processUploadImage(values.careerHeroSection.images3)
      }

      if (values.lifeAtRapidMoney?.features) {
        values.lifeAtRapidMoney.features = values.lifeAtRapidMoney.features.map((f) => ({
          ...f,
          icon: f.icon ? UploadUtils.processUploadImage(f.icon) : null,
        }));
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
        <CareerPageView data={formFor} />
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
        {/* Career Hero Section */}
        <Card title="Career Hero Section" style={{ marginBottom: 24 }} type="inner" size="small">
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                label="Title"
                name={["careerHeroSection", "title"]}
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label="Title"
                name={["careerHeroSection", "subtitle"]}
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                label="Images"
                name={["careerHeroSection", "images1"]}
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps} >
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Images"
                name={["careerHeroSection", "images2"]}
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps} >
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Images"
                name={["careerHeroSection", "images3"]}
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps} >
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Col>


            <Col span={24}>
              <Form.Item
                label="Core Title"
                name={["careerHeroSection", "coreTitle"]}
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.List name={["careerHeroSection", "coreValues"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <div
                        key={key}
                        style={{ display: "flex", gap: "12px", marginBottom: "12px", width: "100%" }}
                      >
                        <Form.Item
                          name={name}
                          {...restField}
                          style={{ flex: 1, marginBottom: 0 }}
                        >
                          <Input placeholder={`core value ${key + 1}`} />
                        </Form.Item>
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{ color: "#ff4d4f", fontSize: 18, cursor: "pointer", }}
                        />
                      </div>
                    ))}
                    <Form.Item style={{ marginBottom: 0 }}>
                      <Button type="dashed" onClick={() => add()} block>
                        Add Description <PlusOutlined />
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>
            </Col>
          </Row>
        </Card>

        {/* Life at RapidMoney Section */}

        <Card title="Life At RapidMoney" style={{ marginBottom: 24 }} type="inner" size="small">
          <Form.Item label="Title" name={["lifeAtRapidMoney", "title"]}>
            <Input />
          </Form.Item>

          <LifeAtRapidMoneySortable setData={setData} form={form} />

          {/* <Form.List name={["lifeAtRapidMoney", "features"]}>
            {(fields, { add, remove }) => (
              <>
                <Card type="inner" title="Features" size="small">
                  <Row gutter={[16, 16]}>
                    {fields.map(({ key, name, ...restField },index) => (
                      <Col span={8} key={key}>
                        <Card
                          size="small"
                          type="inner"
                          title={`Feature ${index + 1}`}
                          extra={
                            <MinusCircleOutlined
                              onClick={() => remove(name)}
                              style={{
                                color: "#ff4d4f",
                                fontSize: 16,
                                cursor: "pointer",
                              }}
                            />
                          }
                        >
                          <Form.Item
                            label="Text"
                            name={[name, "text"]}
                            {...restField}
                            tooltip="Add br Tag for line break ex. Rapid<br/>Money"
                          >
                            <Input />
                          </Form.Item>

                          <Form.Item
                            label="Icon"
                            name={[name, "icon"]}
                            {...restField}
                            {...UploadUtils.formItemProps} z
                            style={{ marginBottom: 0 }}
                          >
                            <Upload {...UploadUtils.buttonPreviewProps}>
                              <UploadUtils.CardContent />
                            </Upload>
                          </Form.Item>
                        </Card>
                      </Col>
                    ))}
                  </Row>

                  <Button
                    type="dashed"
                    onClick={() => add()}
                    block
                    // icon={<PlusOutlined />}
                    style={{ marginTop: 16 }}
                  >
                    Add Feature <PlusOutlined />
                  </Button>
                </Card>
              </>
            )}
          </Form.List> */}
        </Card>

        {/* Job Openings Section */}
        <Card title="Job Openings" style={{ marginBottom: 24 }} type="inner" size="small">
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item label="Title" name={["jobOpenings", "title"]}>
                <Input />
              </Form.Item>
            </Col>

            <Col span={24}>
              <JobOpeningSortable setData={setData} form={form} />
              {/* <Form.List name={["jobOpenings", "jobs"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, index) => (
                      <Card
                        key={key}
                        type="inner"
                        size="small"
                        title={`Job ${index + 1}`}
                        style={{ marginBottom: 16 }}
                        extra={
                          fields.length > 1 && (
                            <MinusCircleOutlined
                              onClick={() => remove(name)}
                              style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                            />
                          )
                        }
                      >
                        <Row gutter={16}>
                          <Col span={12}>
                            <Form.Item
                              label="Job Title"
                              name={[name, "title"]}
                              {...restField}
                            >
                              <Input placeholder="e.g. Frontend Developer" />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item
                              label="Experience"
                              name={[name, "experience"]}
                              {...restField}
                            >
                              <Input placeholder="e.g. 2+ Years" />
                            </Form.Item>
                          </Col>
                      
                        </Row>
                      </Card>
                    ))}
                    <Form.Item style={{ marginBottom: 0 }}>
                      <Button type="dashed" onClick={() => add()} block>
                        Add Job <PlusOutlined />
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List> */}
            </Col>
          </Row>
        </Card>


        <Col span={24} style={{ marginBottom: 30 }}>
          <SearchEngineListingSection />
        </Col>

        <Form.Item style={{ textAlign: "right" }}>
          <Button type="primary" htmlType="submit">
            Update Page
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default CareerPageForm;
