import React, { useState } from "react";
import { Form, Input, Button, Card, Row, Col, Upload } from "antd";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PageHeader from "../../../components/pageHeader";
import AboutUsPageView from "../pages-view/AboutUsPageView";
import UploadUtils from "../../../utilities/uploadUtils";
// import {
//   MinusCircleOutlined,
//   PlusOutlined,
// } from "@ant-design/icons";
import SliderSortable from "../../../components/about-draggable/SliderSortable";
import SetUsApart from "../../../components/about-draggable/SetUsApart";
import OurTeam from "../../../components/about-draggable/OurTeam";

const { TextArea } = Input;

const AboutUsPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
      }
      // Promo Section Image
      // if (values.promoSection?.image) {
      //   values.promoSection.image = UploadUtils.processUploadImage(values.promoSection.image);
      // }

      // Slider Section images
      if (values.sliderSection?.contentSliderBlocks) {
        values.sliderSection.contentSliderBlocks = values.sliderSection.contentSliderBlocks.map((item) => ({
          ...item,
          image: UploadUtils.processUploadImage(item.image),
        }));
      }

      // Set Us Apart section images
      if (values.setUsApart?.cards) {
        values.setUsApart.cards = values.setUsApart.cards.map((card) => ({
          ...card,
          image: UploadUtils.processUploadImage(card.image),
        }));
      }

      // CEO Image
      if (values.aboutCeo?.image) {
        values.aboutCeo.image = UploadUtils.processUploadImage(values.aboutCeo.image);
      }

      // Leadership board images
      if (values.ourTeam?.leadershipBoard) {
        values.ourTeam.leadershipBoard = values.ourTeam.leadershipBoard.map((leader) => ({
          ...leader,
          image: UploadUtils.processUploadImage(leader.image),
        }));
      }

      if (values.ourTeam?.sections) {
        values.ourTeam.sections = values.ourTeam.sections.map((section) => {
          const updatedSection = { ...section };
          if (section.persons) {
            updatedSection.persons = section.persons.map((person) => ({
              ...person,
              image: UploadUtils.processUploadImage(person.image),
            }));
          }
          return updatedSection;
        });
      }


      // Team member images
      // if (values.ourTeam?.teamMembers) {
      //   values.ourTeam.teamMembers = values.ourTeam.teamMembers.map((member) => ({
      //     ...member,
      //     image: UploadUtils.processUploadImage(member.image),
      //   }));
      // }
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
        <AboutUsPageView data={formFor} />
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

          {/* Who We Are Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Who We Are" size="small" type="inner">
              <Form.Item label="Title" name={["whoWeAre", "title"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Content 1" name={["whoWeAre", "content1"]}>
                <TextArea rows={3} />
              </Form.Item>
              <Form.Item label="Content 2" name={["whoWeAre", "content2"]} style={{ marginBottom: 0 }}>
                <TextArea rows={3} />
              </Form.Item>
            </Card>
          </Col>

          {/* About Slider Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Slider Section" size="small" type="inner">
              <Card size="small" style={{ backgroundColor: "#fafafa" }}>
                <SliderSortable setData={setData} form={form} />
                {/* <Form.List name={["sliderSection", "contentSliderBlocks"]}>

                  {(fields, { add, remove }) => (
                    <>
                      <Row gutter={[12, 12]}>
                        {fields.map(({ key, name, ...restField },index) => (
                          <Col span={12} key={key}>
                            <Card
                              size="small"
                              title={`Block ${index + 1}`}
                              extra={
                                fields.length > 1 && (
                                  <MinusCircleOutlined
                                    onClick={() => remove(name)}
                                    style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                                  />
                                )
                              }
                              type="inner"
                            >
                              <Form.Item
                                label="Image"
                                name={[name, "image"]}
                                {...restField}
                                {...UploadUtils.formItemProps}
                              >
                                <Upload {...UploadUtils.buttonPreviewProps}>
                                  <UploadUtils.CardContent />
                                </Upload>
                              </Form.Item>

                              <Form.Item
                                label="Image Title"
                                name={[name, "imageTitle"]}
                                {...restField}
                              >
                                <Input placeholder="Optional" />
                              </Form.Item>

                              <Form.Item
                                label="Description"
                                name={[name, "description"]}
                                {...restField}
                                style={{ marginBottom: 0 }}
                              >
                                <TextArea rows={3} placeholder="Optional" />
                              </Form.Item>
                            </Card>
                          </Col>
                        ))}
                      </Row>

                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        style={{ marginTop: 12 }}
                      >
                        Add Block <PlusOutlined />
                      </Button>
                    </>
                  )}
                </Form.List> */}
              </Card>
            </Card>
          </Col>

          {/* Set Us Apart Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Set Us Apart section" size="small" type="inner">
              <Form.Item label="Main Title" name={["setUsApart", "title"]}>
                <Input />
              </Form.Item>
              <SetUsApart setData={setData} form={form} />
              {/* <Form.List name={["setUsApart", "cards"]}>
                {(fields, { add, remove }) => (
                  <>
                    <Row gutter={[12, 12]}>
                      {fields.map(({ key, name, ...restField },index) => (
                        <Col span={12} key={key}>
                          <Card
                            size="small"
                            title={`Card ${index + 1}`}
                            extra={
                              fields.length > 1 && (
                                <MinusCircleOutlined
                                  onClick={() => remove(name)}
                                  style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                                />
                              )
                            }
                          >
                            <Form.Item
                              label="Image"
                              name={[name, "image"]}
                              {...restField}
                              {...UploadUtils.formItemProps}
                            >
                              <Upload {...UploadUtils.buttonPreviewProps}>
                                <UploadUtils.CardContent />
                              </Upload>
                            </Form.Item>

                            <Form.Item
                              label="Image Title"
                              name={[name, "title"]}
                              {...restField}
                            >
                              <Input placeholder="Optional" />
                            </Form.Item>

                            <Form.Item
                              label="Description"
                              name={[name, "description"]}
                              {...restField}
                              style={{ marginBottom: 0 }}
                            >
                              <TextArea rows={3} placeholder="Optional" />
                            </Form.Item>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      style={{ marginTop: 12 }}
                    >
                      Add <PlusOutlined />
                    </Button>
                  </>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* About CEO Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="About CEO Section" size="small" type="inner">
              <Form.Item label="CEO Name" name={["aboutCeo", "name"]}>
                <Input />
              </Form.Item>

              <Form.Item label="Designation" name={["aboutCeo", "designation"]}>
                <Input />
              </Form.Item>

              <Form.Item
                label="Description"
                name={["aboutCeo", "description"]}
                tooltip = "Enter a short paragraph about the CEO (max 300 characters)"
              >
                <TextArea rows={4} />
              </Form.Item>

              <Form.Item
                label="CEO Image"
                name={["aboutCeo", "image"]}
                {...UploadUtils.formItemProps}
                style={{ marginBottom: 0 }}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Card>
          </Col>

          {/* About Our Team Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="About Our Team Section" size="small" type="inner">

              <OurTeam setData={setData} data={data} form={form}/>

              {/* <Form.List name={["ourTeam", "sections"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, idx) => (
          
                      <Card
                        size="small"
                        style={{ marginBottom: 24 }}
                        title={`Our Team ${idx + 1}`}
                        extra={
                          fields.length > 1 && (
                            <MinusCircleOutlined
                              onClick={() => remove(name)}
                              style={{
                                color: "#ff4d4f",
                                fontSize: 16,
                                cursor: "pointer",
                              }}
                            />
                          )
                        }
                      >
                        <Form.Item {...restField} name={[name, "title"]}>
                          <Input placeholder="" />
                        </Form.Item>

                        <Form.List name={[name, "persons"]}>
                          {(fields, { add, remove }) => (
                            <>
                              <Row gutter={[12, 12]}>
                                {fields.map(({ key, name, ...restField },index) => (
                                  <Col span={12} key={key}>
                                    <Card
                                      size="small"
                                      title={`Member ${index + 1}`}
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
                                        {...restField}
                                        name={[name, "image"]}
                                        label="Image"
                                        {...UploadUtils.formItemProps}
                                      >
                                        <Upload {...UploadUtils.buttonPreviewProps}>
                                          <UploadUtils.CardContent />
                                        </Upload>
                                      </Form.Item>

                                      <Form.Item
                                        {...restField}
                                        name={[name, "name"]}
                                        label="Name"
                                        rules={[{ required: true, message: "Enter name" }]}
                                      >
                                        <Input />
                                      </Form.Item>

                                      <Form.Item
                                        {...restField}
                                        name={[name, "designation"]}
                                        label="Designation"
                                        rules={[{ required: true, message: "Enter designation" }]}
                                      >
                                        <Input />
                                      </Form.Item>

                                      <Form.Item
                                        {...restField}
                                        name={[name, "linkedin"]}
                                        label="LinkedIn Link"
                                        rules={[
                                          { type: "url", message: "Enter valid URL" },
                                        ]}
                                      >
                                        <Input placeholder="https://linkedin.com/in/username" />
                                      </Form.Item>

                                      <Form.Item
                                        {...restField}
                                        name={[name, "description"]}
                                        label="Description"
                                      >
                                        <Input.TextArea
                                          rows={3}
                                          maxLength={300}
                                          placeholder="Enter a short paragraph (max 300 characters)"
                                          showCount
                                        />
                                      </Form.Item>
                                    </Card>
                                  </Col>
                                ))}
                              </Row>

                              <Button
                                type="dashed"
                                onClick={() => add()}
                                block
                                icon={<PlusOutlined />}
                                style={{ marginTop: 12 }}
                              >
                                Add Member
                              </Button>
                            </>
                          )}
                        </Form.List>

                      </Card>
                    ))}

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      style={{ marginTop: 12 }}
                    >
                      Add Section
                    </Button>
                  </>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* Promo Section */}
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
          <Col span={24} style={{ textAlign: "right" }}>
            <Form.Item>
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

export default AboutUsPageForm; 