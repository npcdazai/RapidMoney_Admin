import React, { useState } from "react";
import { Form, Input, Button, Card, Upload, Row, Col } from "antd";
import UploadUtils from "../../../utilities/uploadUtils";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PageHeader from "../../../components/pageHeader";
import ProductPageView from "../pages-view/ProductPageView";
import {
  MinusCircleOutlined,
  PlusOutlined
} from "@ant-design/icons";
// import { CaretRightOutlined } from '@ant-design/icons';
import QuestionSortable from "../../../components/product-draggable/QuestionSortable";

const { TextArea } = Input;

const ProductPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
      }
      if (values.heroSection?.image) {
        values.heroSection.image = UploadUtils.processUploadImage(values.heroSection.image);
      }
      if (values.repaymentData?.image) {
        values.repaymentData.image = UploadUtils.processUploadImage(values.repaymentData.image);
      }
      if (values.instantAccess?.image) {
        values.instantAccess.image = UploadUtils.processUploadImage(values.instantAccess.image);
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
        <ProductPageView data={formFor} />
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
        loading={loading}
      >
        <Row gutter={16}>
          {/* Global Hero Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Global Hero Section" size="small" type="inner">
              <Form.Item required label="Title" name={["heroSection", "title"]} tooltip="Add Span Tag for Green Text ex. Rapid <span>Money</span>">
                <Input />
              </Form.Item>

              <Form.List name={["heroSection", "descriptions"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, index) => (
                      <div
                        key={key}
                        style={{
                          display: "flex",
                          gap: "12px",
                          marginBottom: "12px",
                          width: "100%",
                        }}
                      >
                        <Form.Item
                          label={`Description ${index + 1}`}
                          name={name}
                          {...restField}
                          style={{ flex: 1, marginBottom: 0 }}
                          rules={[{ required: true, message: "Please enter a description" }]}
                        >
                          <Input placeholder="Enter description" />
                        </Form.Item>

                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{
                            color: "#ff4d4f",
                            // fontSize: 18,
                            cursor: "pointer",
                            marginTop: 30,
                          }}
                        />
                      </div>
                    ))}

                    <Form.Item>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        icon={<PlusOutlined />}
                        style={{ width: "100%" }}
                      >
                        Add Description
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List>

              {/* <Form.List name={["heroSection", "descriptions"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <Card
                        key={key}
                        type="inner"
                        size="small"
                        style={{ marginBottom: 16 }}
                        title={`Paragraph ${key + 1}`}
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
                          name={name}
                          {...restField}
                          rules={[{ required: true, message: "Please enter a description" }]}
                        >
                          <TextArea rows={2} placeholder="Enter description paragraph" />
                        </Form.Item>
                      </Card>
                    ))}

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      icon={<PlusOutlined />}
                      block
                    >
                      Add Description
                    </Button>
                  </>
                )}
              </Form.List> */}

              <Form.Item label="Image" name={["heroSection", "image"]} {...UploadUtils.formItemProps}>
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
              <Form.Item
                label="Apply Label"
                name={["heroSection", "applyLabel"]}
                style={{ marginBottom: 0 }}
              >
                <Input />
              </Form.Item>
            </Card>
          </Col>

          {/* Product Repayment Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Repayment Section" size="small" type="inner">
              {/* Section Title */}
              <Form.Item label="Title" name={["repaymentData", "title"]}>
                <Input />
              </Form.Item>

              {/* Document Requirement Title */}
              {/* <Form.Item label="Document Requirement Title" name={["repaymentData", "documentRequirementTitle"]}>
                <Input />
              </Form.Item> */}

              {/* Dynamic Document Required List */}
              {/* <Form.List name={["repaymentData", "documentRequired"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, index) => (
                      <div
                        key={key}
                        style={{ display: "flex", gap: "12px", marginBottom: "12px", width: "100%" }}
                      >
                        <Form.Item
                          label={`Item ${index + 1}`}
                          name={name}
                          {...restField}
                          style={{ flex: 1, marginBottom: 0 }}
                        >
                          <Input placeholder="Enter document item" />
                        </Form.Item>
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{
                            color: "#ff4d4f",
                            fontSize: 18,
                            cursor: "pointer",
                            marginTop: 30,
                          }}
                        />
                      </div>
                    ))}
                    <Form.Item>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        icon={<PlusOutlined />}
                        style={{ width: "100%" }}
                      >
                        Add Document Item
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List> */}

              {/* Eligibility Title */}
              {/* <Form.Item label="Eligibility Title" name={["repaymentData", "eligibilityTitle"]}>
                <Input />
              </Form.Item> */}

              {/* Dynamic Eligibility List */}
              {/* <Form.List name={["repaymentData", "eligibility"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, index) => (
                      <div
                        key={key}
                        style={{ display: "flex", gap: "12px", marginBottom: "12px", width: "100%" }}
                      >
                        <Form.Item
                          label={`Item ${index + 1}`}
                          name={name}
                          {...restField}
                          style={{ flex: 1, marginBottom: 0 }}
                        >
                          <Input placeholder="Enter eligibility item" />
                        </Form.Item>
                        <MinusCircleOutlined
                          onClick={() => remove(name)}
                          style={{
                            color: "#ff4d4f",
                            fontSize: 18,
                            cursor: "pointer",
                            marginTop: 30,
                          }}
                        />
                      </div>
                    ))}
                    <Form.Item>
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        icon={<PlusOutlined />}
                        style={{ width: "100%" }}
                      >
                        Add Eligibility Item
                      </Button>
                    </Form.Item>
                  </>
                )}
              </Form.List> */}

              <Form.List name={["repaymentData", "sections"]}>
                {(sectionFields, { add: addSection, remove: removeSection }) => (
                  <Card size="small" type="inner" style={{ marginBottom: 24 }}>
                    {sectionFields.map(({ key: sectionKey, name: sectionName, ...restSectionField }, index) => (
                      <Card
                        key={sectionKey}
                        type="inner"
                        size="small"
                        title={`Section ${index + 1}`}
                        style={{ marginBottom: 16 }}
                        extra={
                          <MinusCircleOutlined
                            onClick={() => removeSection(sectionName)}
                            style={{
                              color: "#ff4d4f",
                              // fontSize: 18,
                              cursor: "pointer",
                            }}
                          />
                        }
                      >
                        {/* Section Title */}
                        <Form.Item
                          label="Section Title"
                          name={[sectionName, "title"]}
                          {...restSectionField}
                        >
                          <Input placeholder="Enter section title" />
                        </Form.Item>

                        {/* Dynamic Items Inside Section */}
                        {/* <Form.List name={[sectionName, "items"]}>
                          {(itemFields, { add: addItem, remove: removeItem }) => (
                            <>
                              {itemFields.map(({ key: itemKey, name: itemName, ...restItemField }, idx) => (
                                <div
                                  key={itemKey}
                                  style={{ display: "flex", gap: "12px", marginBottom: "12px", width: "100%" }}
                                >
                                  <Form.Item
                                    label={`Item ${idx + 1}`}
                                    name={itemName}
                                    {...restItemField}
                                    style={{ flex: 1, marginBottom: 0 }}
                                  >
                                    <Input placeholder="Enter item" />
                                  </Form.Item>
                                  <MinusCircleOutlined
                                    onClick={() => removeItem(itemName)}
                                    style={{
                                      color: "#ff4d4f",
                                      fontSize: 18,
                                      cursor: "pointer",
                                      marginTop: 30,
                                    }}
                                  />
                                </div>
                              ))}

                              <Form.Item>
                                <Button
                                  type="dashed"
                                  onClick={() => addItem()}
                                  icon={<PlusOutlined />}
                                  block
                                >
                                  Add Item
                                </Button>
                              </Form.Item>
                            </>
                          )}
                        </Form.List> */}
                        <Form.List name={[sectionName, "items"]}>
                          {(fields, { add, remove }) => (
                            <>
                              <Row gutter={[12, 12]}>
                                {fields.map(({ key, name, ...restField }, idx) => (
                                  <Col span={24} key={key}>
                                    <Row gutter={[12, 12]} align="middle">
                                      <Col flex="auto">
                                        <Form.Item
                                          label={`Item ${idx + 1}`}
                                          name={name}
                                          {...restField}
                                        // style={{ marginBottom: 0 }}
                                        >
                                          <Input placeholder="Enter item" />
                                        </Form.Item>
                                      </Col>
                                      <Col>
                                        <MinusCircleOutlined
                                          onClick={() => remove(name)}
                                          style={{
                                            color: "#ff4d4f",
                                            // fontSize: 18,
                                            cursor: "pointer",
                                          }}
                                        />
                                      </Col>
                                    </Row>
                                  </Col>
                                ))}
                              </Row>

                              <Form.Item style={{ marginBottom: 0 }}>
                                <Button
                                  type="dashed"
                                  onClick={() => add()}
                                  icon={<PlusOutlined />}
                                  block
                                  style={{ marginTop: 12 }}
                                >
                                  Add Item
                                </Button>
                              </Form.Item>
                            </>
                          )}
                        </Form.List>


                      </Card>
                    ))}

                    {/* Add Section Button */}
                    <Form.Item style={{ marginBottom: 0 }}>
                      <Button
                        type="dashed"
                        onClick={() => addSection()}
                        icon={<PlusOutlined />}
                        block

                      >
                        Add Section
                      </Button>
                    </Form.Item>
                  </Card>
                )}
              </Form.List>


              {/* Image Upload */}
              <Form.Item
                label="Image"
                name={["repaymentData", "image"]}
                {...UploadUtils.formItemProps}
                style={{ marginBottom: 0 }}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Card>
          </Col>

          {/* Product Term Loans Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Term Loans Section" size="small" type="inner">
              <Form.Item label="Section Title" name={["productTermLoanSection", "termLoansTitle"]}>
                <Input />
              </Form.Item>
              <Form.Item shouldUpdate style={{ marginBottom: 0 }}>
                {() => (
                  <Row gutter={[12, 12]}>
                    {/* Documents Required Section */}
                    <Col span={24}>
                      <Card title="Documents Required" size="small" type="inner">
                        <Form.Item name={['productTermLoanSection', 'documentsSection', 'sectionTitle']} label="Section Title">
                          <Input placeholder="e.g., Documents Required" />
                        </Form.Item>

                        <Form.List name={['productTermLoanSection', 'documentsSection', 'documents']}>
                          {(fields, { add, remove }) => (
                            <>
                              {fields.map(({ key, name }, index) => (
                                <Card key={key} size="small" style={{ marginBottom: 12 }}
                                  title={`Document ${index + 1}`}
                                  extra={
                                    <Button
                                      type="link"
                                      icon={<MinusCircleOutlined />}
                                      onClick={() => remove(name)}
                                      danger
                                    />
                                  }>
                                  <Row gutter={12}>
                                    <Col span={24}>
                                      <Form.Item
                                        name={[name, "title"]}
                                        label="Title"
                                        rules={[{ required: true, message: "Please enter title" }]}
                                      >
                                        <Input placeholder="" />
                                      </Form.Item>
                                    </Col>
                                    <Col span={24}>
                                      <Form.Item
                                        name={[name, "description"]}
                                        label="Description"
                                        rules={[{ required: true, message: "Please enter description" }]}
                                        style={{ marginBottom: 0 }}
                                      >
                                        <Input placeholder="" />
                                      </Form.Item>
                                    </Col>
                                  </Row>
                                  {/* <Button
                                    type="link"
                                    icon={<MinusCircleOutlined />}
                                    onClick={() => remove(name)}
                                    danger
                                  >
                                    Remove
                                  </Button> */}
                                </Card>
                              ))}
                              <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                Add Document
                              </Button>
                            </>
                          )}
                        </Form.List>
                      </Card>
                    </Col>

                    {/* Eligibility Section */}
                    <Col span={24}>
                      <Card title="Eligibility" size="small" type="inner">
                        <Form.Item
                          name={['productTermLoanSection', 'eligibilitySection', 'sectionTitle']}
                          label="Section Title"
                          rules={[{ required: true, message: 'Please enter section title' }]}
                        >
                          <Input placeholder="" />
                        </Form.Item>

                        <Card size="small" type="inner">
                          <Form.List name={['productTermLoanSection', 'eligibilitySection', 'items']}>
                            {(fields, { add, remove }) => (
                              <>
                                {fields.map(({ key, name }) => (
                                  <Row key={key} gutter={12} align="middle" style={{ marginBottom: 12 }}>
                                    <Col span={23}>
                                      <Form.Item
                                        name={[name, 'eligibility']}
                                        rules={[{ required: true, message: 'Please enter eligibility item' }]}
                                        noStyle
                                      >
                                        <Input placeholder="" />
                                      </Form.Item>
                                    </Col>
                                    <Col span={1}>
                                      <Button
                                        type="link"
                                        icon={<MinusCircleOutlined />}
                                        onClick={() => remove(name)}
                                        danger
                                      />
                                    </Col>
                                  </Row>
                                ))}
                                <Form.Item noStyle>
                                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    Add Eligibility
                                  </Button>
                                </Form.Item>
                              </>
                            )}
                          </Form.List>
                        </Card>
                      </Card>
                    </Col>

                    {/* Loan Criteria Table */}
                    <Col span={24}>
                      <Card title="Loan Criteria Table" type="inner" size="small">
                        <Form.List name={['productTermLoanSection', 'criteriaTable']}>
                          {(fields, { add, remove }) => (
                            <Card size="small" type="inner">
                              <Row gutter={16} style={{ marginBottom: 8, fontWeight: 600 }}>
                                <Col span={8}>Criteria</Col>
                                <Col span={8}>Minimum</Col>
                                <Col span={8}>Maximum</Col>
                              </Row>
                              {fields.map(({ key, name }) => (
                                <Row gutter={16} key={key} style={{ marginBottom: 12 }}>
                                  <Col span={8}>
                                    <Form.Item name={[name, "criteria"]} noStyle>
                                      <Input placeholder="" />
                                    </Form.Item>
                                  </Col>
                                  <Col span={8}>
                                    <Form.Item name={[name, "min"]} noStyle>
                                      <Input placeholder="" />
                                    </Form.Item>
                                  </Col>
                                  <Col span={7}>
                                    <Form.Item name={[name, "max"]} noStyle>
                                      <Input placeholder="" />
                                    </Form.Item>
                                  </Col>
                                  <Col span={1}>
                                    <Button
                                      type="link"
                                      icon={<MinusCircleOutlined />}
                                      onClick={() => remove(name)}
                                      danger
                                    />
                                  </Col>
                                </Row>
                              ))}
                              <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                Add Row
                              </Button>
                            </Card>
                          )}
                        </Form.List>
                      </Card>
                    </Col>
                  </Row>
                )}
              </Form.Item>
            </Card>
          </Col>

          {/* Product Instant Access Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Instant Access Section" size="small" type="inner">
              {/* Description */}

              {/* Image Upload */}
              <Form.Item
                label="Image"
                name={["instantAccess", "image"]}
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>

              {/* Download Button Label */}
              <Form.Item
                label="Download Button Label"
                name={["instantAccess", "downloadButtonLabel"]}
              >
                <Input placeholder="e.g., Download Now" />
              </Form.Item>

              <Form.Item
                label="Description"
                name={["instantAccess", "description"]}
                style={{ marginBottom: 0 }}
                tooltip="Add Span Tag for Green Text ex. Rapid <span>Money</span>"
              >
                <TextArea rows={4} />
              </Form.Item>

            </Card>
          </Col>


          {/* Product FAQ Section - Already implemented separately */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="FAQ Section" size="small" type="inner">
              <Form.Item label="FAQ Title" name={["faqSection", "title"]}>
                <Input />
              </Form.Item>

              <QuestionSortable  setData={setData} form={form}/>
              {/* <Form.List name={["faqSection", "questions"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, index) => (
                      <Collapse bordered={false} expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />} style={{ marginBottom: "20px" }}>
                        <Collapse.Panel header={`Question ${index + 1}`} key={index} extra={
                          fields.length > 1 && (
                            <MinusCircleOutlined
                              onClick={() => remove(name)}
                              style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                            />
                          )
                        }>
                          <Card
                            key={key}
                            size="small"
                            type="inner"
                            style={{ marginBottom: 16 }}
                            // title={`Question ${index + 1}`}
                            // extra={
                            //   <MinusCircleOutlined
                            //     onClick={() => remove(name)}
                            //     style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                            //   />
                            // }
                          >
                            <Form.Item
                              label="Question"
                              name={[name, "question"]}
                              {...restField}
                            >
                              <Input />
                            </Form.Item>

                            <Form.Item
                              label="Answer"
                              name={[name, "answer"]}
                              {...restField}
                              style={{ marginBottom: 0 }}
                            >
                              <Input.TextArea rows={3} />
                            </Form.Item>
                          </Card>
                        </Collapse.Panel>
                      </Collapse>
                    ))}

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      icon={<PlusOutlined />}
                      block
                      style={{ marginTop: 12 }}
                    >
                      Add Question
                    </Button>
                  </>
                )}
              </Form.List> */}
            </Card>
          </Col>


          {/* Promo Section - Already implemented separately */}
          {/* <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Promo Section" size="small" type="inner">
              <Form.Item label="Title" name={["promoSection", "title"]}>
                <Input />
              </Form.Item>

              <Form.Item label="Main Image" name={["promoSection", "image"]} {...UploadUtils.formItemProps} style={{ marginBottom: 0 }}>
                <Upload {...UploadUtils.buttonPreviewMultipleProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>
            </Card>
          </Col> */}

          {/* SEO & Submit */}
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

export default ProductPageForm;
