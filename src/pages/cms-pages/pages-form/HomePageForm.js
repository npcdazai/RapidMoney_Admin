import { useCallback, useEffect, useState } from "react";
import { Form, Input, Button, Card, Row, Col, Upload, Select, Flex, Image } from "antd";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PageHeader from "../../../components/pageHeader";
import HomePageView from "../pages-view/HomePageView";
import UploadUtils from "../../../utilities/uploadUtils";
// import {
//   MinusCircleOutlined,
//   PlusOutlined,
// } from "@ant-design/icons";

import endpoints from "../../../constants/endpoints";
import requests from "../../../utilities/api";
// import { CaretRightOutlined } from '@ant-design/icons';
import HeroSliderSortable from "../../../components/home-draggable/HeroSliderSortable";
import BenefitSortable from "../../../components/home-draggable/BenefitSortable";
import PersonalStatSortable from "../../../components/home-draggable/PersonalStatSortable";
import PartnerSortable from "../../../components/home-draggable/PartnerSortable";
import LoanStepSortable from "../../../components/home-draggable/LoanStepSortable";
import FaqSortable from "../../../components/faqs-dragable/FaqSortable";


const HomePageForm = ({ mode, formFor = {}, editLayout, title }) => {

  const [data, setData] = useState({ ...formFor?.pageData });
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [blogLoading, setBlogLoading] = useState(false);
  const [tabTitles,setTabTitles] = useState({})


  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      // SEO Feature Image
      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
      }
      // Hero Slides
      if (values.heroSlides) {
        values.heroSlides = values.heroSlides.map((i) => ({
          ...i,
          swiper_image: UploadUtils.processUploadImage(i.swiper_image),
        }));
      }
      // Benefit Section Features Icons
      if (values.benefitSection?.features) {
        values.benefitSection.features = values.benefitSection.features.map((feature) => ({
          ...feature,
          icon: UploadUtils.processUploadImage(feature.icon),
        }));
      }
      // Personal Loan Section Main Image
      if (values.personalLoanSection?.mainImage) {
        values.personalLoanSection.mainImage = UploadUtils.processUploadImage(values.personalLoanSection.mainImage);
      }
      // Personal Loan Section Stats Icons
      if (values.personalLoanSection?.stats) {
        values.personalLoanSection.stats = values.personalLoanSection.stats.map((stat) => ({
          ...stat,
          icon: UploadUtils.processUploadImage(stat.icon),
        }));
      }
      // Loan Step Section QR Image
      if (values.loanStep?.cta?.qrImage) {
        values.loanStep.cta.qrImage = UploadUtils.processUploadImage(values.loanStep.cta.qrImage);
      }
      // Loan Step Section Steps Images
      if (values.loanStep?.steps) {
        values.loanStep.steps = values.loanStep.steps.map((step) => ({
          ...step,
          image: UploadUtils.processUploadImage(step.image),
        }));
      }
      // Partner Section Logos
      if (values.partnerSection?.partners) {
        values.partnerSection.partners = values.partnerSection.partners.map((partner) => ({
          ...partner,
          logo: UploadUtils.processUploadImage(partner.logo),
        }));
      }
      // News Section Cards Images
      if (values.newsSection?.cards) {
        values.newsSection.cards = values.newsSection.cards.map((card) => ({
          ...card,
          image: UploadUtils.processUploadImage(card.image),
        }));
      }
      // Promo Section Image
      // if (values.promoSection?.image) {
      //   values.promoSection.image = UploadUtils.processUploadImage(values.promoSection.image);
      // }
      // Related Blogs
      if (
        values.newsSection &&
        Array.isArray(values.newsSection.relatedBlogs)
      ) {
        values.newsSection.relatedBlogsData = blogs
          .filter((b) => values.newsSection.relatedBlogs.includes(b.id))
          .map((b) => ({
            title: b.title,
            slug: b.seo?.slug,
            date: b.createdAt,
            image: b?.featuredImg?.[0]?.url || null,
            authorName: `${b.author?.firstName || ''} ${b.author?.lastName || ''}`.trim(),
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

  const fetchBusinesses = useCallback(async () => {
    setBlogLoading(true);
    try {
      const api = requests();
      const response = await api.get(endpoints.get_public_blogs, {}, true);
      setBlogs(response?.data?.data || []);
    } catch (e) {
      console.error("Failed to fetch blogs:", e);
      setBlogs([]);
    } finally {
      setBlogLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusinesses();
  }, [fetchBusinesses]);

  const handleTabTitleChange = (stepIndex, value) => {
    setTabTitles(prev => ({
      ...prev,
      [stepIndex]: value
    }));
  }


  if (mode === "View") {
    return (
      <>
        <PageHeader title={`${title?.replace("-", " ")} Page`} />
        <HomePageView data={data} />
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
            <Card
              title="Hero Slide"
              size="small"
              bodyStyle={{ padding: "12px", }}
              type="inner"
            >
              <Card size="small" style={{ backgroundColor: "#fafafa" }}>
                <HeroSliderSortable  setData={setData} form={form} />
                {/* <Form.List name="heroSlides">
                  {(fields, { add, remove }) => {
                    if (fields.length === 0) {
                      fields.push({ key: 0, name: 0 });
                    }
                    return (
                      <>
                        <Row gutter={[12, 12]}>
                          {fields.map(({ key, name, ...restField }, idx) => (
                            <Col span={12} key={key}>
                              <Card
                                key={key}
                                title={`Hero Slide ${idx + 1}`}
                                size="small"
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
                                <Form.Item
                                  label="Title"
                                  name={[name, "title"]}
                                  rules={[{ required: true, message: "Please enter a title" }]}
                                  {...restField}
                                  tooltip="Add Span Tag for Green Text ex. Rapid <span>Money</span>"
                                >
                                  <Input />
                                </Form.Item>

                                <Form.Item
                                  label="Description"
                                  name={[name, "description"]}
                                  rules={[{ required: true, message: "Please enter a description" }]}
                                  {...restField}
                                >
                                  <Input.TextArea rows={3} />
                                </Form.Item>

                                <Form.Item
                                  label="Apply Button Label"
                                  name={[name, "applyButton", "label"]}
                                  {...restField}
                                >
                                  <Input />
                                </Form.Item>

                                <Form.Item
                                  label="Apply Button Link"
                                  name={[name, "applyButton", "link"]}
                                  {...restField}
                                >
                                  <Input />
                                </Form.Item>

                                <Form.Item
                                  label={
                                    <span>
                                      Banner Image{" "}
                                      <Popover placement="right" title="W * H" content="700 x 700">
                                        <QuestionCircleOutlined />
                                      </Popover>
                                    </span>
                                  }
                                  name={[name, "swiper_image"]}
                                  {...UploadUtils.formItemProps}
                                  wrapperCol={{ span: 24 }}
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
                        {
                          fields.length < 5 && (
                            <Button
                              type="dashed"
                              onClick={() => add()}
                              block
                              style={{ marginTop: 12 }}

                            >
                              Add Slide <PlusOutlined />
                            </Button>
                          )
                        }
                      </>
                    );
                  }}
                </Form.List> */}
              </Card>
            </Card>
          </Col>

          {/* Benefit Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Benefit Section" style={{ marginBottom: 0 }} size="small" type="inner">
              <Form.Item label="Title" name={["benefitSection", "title"]}>
                <Input />
              </Form.Item>
              <BenefitSortable form={form} setData={setData} />

              {/* <Form.List name={["benefitSection", "features"]}>
                {(fields, { add, remove }) => (
                  <>
                    <Card type="inner" title="Features" size="small">
                      <Row gutter={[12, 12]}>
                        {fields.map(({ key, name, ...restField }, index) => (
                          <Col span={8} key={key}>
                            <Card
                              size="small"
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
                                {...UploadUtils.formItemProps}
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
                        style={{ marginTop: 16 }}
                      >
                        Add Feature <PlusOutlined />
                      </Button>
                    </Card>
                  </>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* Personal Loan Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Personal Loan Section" size="small" type="inner">
              {/* Title and subtitle */}
              <Form.Item label="Title" name={["personalLoanSection", "title"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Subtitle" name={["personalLoanSection", "subtitle"]}>
                <Input />
              </Form.Item>

              {/* CTA Apply */}
              {/* <Form.Item label="Apply CTA Label" name={["personalLoanSection", "cta", "apply", "label"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Apply CTA Link" name={["personalLoanSection", "cta", "apply", "link"]}>
                <Input />
              </Form.Item> */}

              {/* CTA Download */}
              {/* <Form.Item label="Download CTA Label" name={["personalLoanSection", "cta", "download", "label"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Download Apple" name={["personalLoanSection", "cta", "download", "apple"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Download Android" name={["personalLoanSection", "cta", "download", "android"]}>
                <Input />
              </Form.Item> */}

              {/* Main Image Upload */}
              <Form.Item
                label="Main Image"
                name={["personalLoanSection", "mainImage"]}
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>

              {/* Background Text */}
              <Form.Item label="Background Text" name={["personalLoanSection", "backgroundText"]}>
                <Input />
              </Form.Item>

              <Form.Item label="Apply Label" name={["personalLoanSection", "applyLabel"]}>
                <Input />
              </Form.Item>
              <Form.Item label="Apply Link" name={["personalLoanSection", "applyLink"]}>
                <Input />
                <Form.Item label="Download Label" name={["personalLoanSection", "downloadLabel"]}>
                  <Input />
                </Form.Item>
              </Form.Item>
              <Form.Item label="Download Link" name={["personalLoanSection", "downloadLink"]}>
                <Input />
              </Form.Item>

              {/* Stats Section */}
              <PersonalStatSortable setData={setData} form={form} />
              {/* <Form.List name={["personalLoanSection", "stats"]}>
                {(fields, { add, remove }) => (
                  <Card
                    type="inner"
                    title="Stats"
                    size="small"
                  >
                    <Row gutter={[16, 16]}>
                      {fields.map(({ key, name, ...restField }, index) => (
                        <Col span={8} key={key}>
                          <Card
                            size="small"
                            title={`Stat ${index + 1}`}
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
                              label="Icon"
                              name={[name, "icon"]}
                              {...restField}
                              {...UploadUtils.formItemProps}
                            >
                              <Upload {...UploadUtils.buttonPreviewProps}>
                                <UploadUtils.CardContent />
                              </Upload>
                            </Form.Item>
                            <Form.Item
                              label="Value"
                              name={[name, "value"]}
                              {...restField}
                            >
                              <Input />
                            </Form.Item>
                            <Form.Item
                              label="Label"
                              name={[name, "label"]}
                              {...restField}
                              style={{ marginBottom: 0 }}
                            >
                              <Input />
                            </Form.Item>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      style={{ marginTop: 16 }}
                    >
                      Add Stat <PlusOutlined />
                    </Button>
                  </Card>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* Loan Step Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Loan Step Section" style={{ marginBottom: 0 }} size="small" type="inner">
              <Form.Item label="Title" name={["loanStep", "title"]}>
                <Input />
              </Form.Item>

              <Form.Item
                label="QR Image"
                name={["loanStep", "cta", "qrImage"]}
                {...UploadUtils.formItemProps}
              >
                <Upload {...UploadUtils.buttonPreviewProps}>
                  <UploadUtils.CardContent />
                </Upload>
              </Form.Item>

              <LoanStepSortable setData={setData} form={form} />
              {/* <Form.List name={["loanStep", "steps"]}>
                {(fields, { add, remove }) => (
                  <Card type="inner" title="Steps" style={{ marginBottom: 0 }} size="small">
                    {fields.map(({ key, name, ...restField }) => (
                      <Card
                        key={key}
                        size="small"
                        title={`Step ${name + 1}`}
                        style={{ marginBottom: 16 }}
                        extra={
                          <MinusCircleOutlined
                            onClick={() => remove(name)}
                            style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                          />
                        }
                      >

                        <Form.Item label="Title" name={[name, "title"]} {...restField}>
                          <Input />
                        </Form.Item>

                        <Form.Item label="Description" name={[name, "description"]} {...restField}>
                          <TextArea rows={3} />
                        </Form.Item>

                        <Form.Item
                          label="Image"
                          name={[name, "image"]}
                          {...restField}
                          {...UploadUtils.formItemProps}
                          style={{ marginBottom: 0 }}
                        >
                          <Upload {...UploadUtils.buttonPreviewProps}>
                            <UploadUtils.CardContent />
                          </Upload>
                        </Form.Item>

                      </Card>
                    ))}

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                    >
                      Add Step <PlusOutlined />
                    </Button>
                  </Card>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* Partner Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Partner Section" size="small" type="inner">
              <Form.Item label="Title" name={["partnerSection", "title"]}>
                <Input />
              </Form.Item>

              <PartnerSortable setData={setData} form={form} />
              {/* <Form.List name={["partnerSection", "partners"]}>
                {(fields, { add, remove }) => (
                  <>
                    <Row gutter={[16, 16]}>
                      {fields.map(({ key, name, ...restField }, index) => (
                        <Col span={12} key={key}>
                          <Card
                            size="small"
                            title={`Partner ${index + 1}`}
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
                              label="Logo"
                              name={[name, "logo"]}
                              {...restField}
                              {...UploadUtils.formItemProps}
                            >
                              <Upload {...UploadUtils.buttonPreviewProps}>
                                <UploadUtils.CardContent />
                              </Upload>
                            </Form.Item>
                            <Form.Item
                              label="Description"
                              name={[name, "description"]}
                              {...restField}
                            >
                              <Input.TextArea rows={2} />
                            </Form.Item>
                            <Form.Item
                              label="Link"
                              name={[name, "link"]}
                              {...restField}
                            >
                              <Input />
                            </Form.Item>

                            <Form.Item
                              label="Button Label"
                              name={[name, "buttonLabel"]}
                              {...restField}
                              style={{ marginBottom: 0 }}
                            >
                              <Input />
                            </Form.Item>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      style={{ marginTop: 16 }}
                    >
                      Add Partner <PlusOutlined />
                    </Button>
                  </>
                )}
              </Form.List> */}
            </Card>
          </Col>

          {/* News Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="News Section" size="small" type="inner">

              <Form.Item label="Section Title" name={["newsSection", "sectionTitle"]} tooltip="Add 'Rapid Money' to show the logo. Example: About Rapid Money">
                <Input />
              </Form.Item>

              <Card
                type="inner"
                size="small"
                style={{ marginTop: 24 }}
                bodyStyle={{ padding: 24, paddingBottom: 0 }}
                title="Related Blogs"
              >
                <Form.Item
                  name={["newsSection", "relatedBlogs"]}
                  rules={[
                    {
                      validator: (_, value) =>
                        value && value.length > 0
                          ? Promise.resolve()
                          : Promise.reject(new Error("Please select at least one blog")),
                    },
                  ]}>
                  <Select
                    mode="multiple"
                    allowClear
                    // maxTagCount={3}
                    maxCount={3}
                    style={{
                      width: "100%",
                    }}
                    placeholder="Select related blogs"
                    size="large"
                    options={blogs?.map((b) => ({
                      label: (
                        <Flex align="center" gap={8}>
                          <Image
                            width={40}
                            src={b?.featuredImg?.[0]?.url}
                            fallback="data:image/png;base64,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iAARCjXbUHMCRMjZqBQiQIRCzTbUnAARcjYqhQgQoVCzDTUnQIScjUohAkQo1GxDzQkQIWejUogAEQo121BzAkTI2agUIkCEQs021JwAEXI2KoUIEKFQsw01J0CEnI1KIQJEKNRsQ80JECFno1KIABEKNdtQcwJEyNmoFCJAhELNNtScABFyNiqFCBChULMNNSdAhJyNSiECRCjUbEPNCRAhZ6NSiAARCjXbUHMCRMjZqBQiQIRCzTbUnAARcjYqhQgQoVCzDTUnQIScjUohAkQo1GxDzQkQIWejUogAEQo121BzAkTI2agUIkCEQs021JwAEXI2KoUIEKFQsw01J0CEnI1KIQJEKNRsQ80JECFno1KIABEKNdtQcwJEyNmoFCJAhELNNtScABFyNiqFCBChULMNNSdAhJyNSiECRCjUbEPNCRAhZ6NSiAARCjXbUHMCRMjZqBQiQIRCzTbUnAARcjYqhQgQoVCzDTUnQIScjUohAkQo1GxDzQkQIWejUogAEQo121BzAkTI2agUIkCEQs021JwAEXI2KoUIEKFQsw01J0CEnI1KIQJEKNRsQ80JECFno1KIABEKNdtQcwJEyNmoFCJAhELNNtScABFyNiqFCBChULMNNSdAhJyNSiEC/wGgKKC4YMA4TAAAAABJRU5ErkJggg=="
                            preview={false}
                          />
                          <span>{b?.title}</span>
                        </Flex>
                      ),
                      value: b?.id,
                    }))}
                    showSearch
                    filterOption={(input, option) => {
                      const text = (option?.label.props.children || [])
                        .flatMap((child) => child.props.children)
                        .flat()
                        .filter((element) => typeof element === "string")
                        .join(" ")
                        .toLowerCase();
                      return text.includes(input.toLowerCase());
                    }}
                    loading={blogLoading}
                    disabled={blogLoading}
                  />
                </Form.Item>
              </Card>
            </Card>
          </Col>

          {/* FAQ Steps Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="FAQ Section" size="small">
              <Form.Item label="FAQ Title" name={["faqSection", "title"]}>
                <Input />
              </Form.Item>

              <FaqSortable
                data={data}
                form={form}
                setData={setData}
                tabTitles={tabTitles}
                handleTabTitleChange={handleTabTitleChange}
              />

              {/* <Form.List name={["faqSection", "steps"]}>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }, index) => {
                      const currentTabTitle = tabTitles[index] ||
                       form.getFieldValue(["faqSection", "steps", index, "tabTitle"]) || `Step ${index + 1}`;
                      return (
                        <Collapse
                          key={key}
                          bordered={false}
                          expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
                          style={{ marginBottom: "20px" }}
                        >
                          <Collapse.Panel
                            header={currentTabTitle}
                            key={index}
                            extra={
                              fields.length > 1 && (
                                <MinusCircleOutlined
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    remove(name);
                                    setTabTitles(prev => {
                                      const newTitles = { ...prev };
                                      delete newTitles[index];
                                      return newTitles;
                                    });
                                  }}
                                  style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                                />
                              )
                            }
                          >
                            <Card
                              key={key}
                              size="small"
                              type="inner"
                              title={`Step ${index + 1}`}
                              style={{ marginBottom: 24 }}
                              extra={
                                fields.length > 1 && (
                                  <MinusCircleOutlined
                                    onClick={() => {
                                      remove(name);
                                      setTabTitles(prev => {
                                        const newTitles = { ...prev };
                                        delete newTitles[index];
                                        return newTitles;
                                      });
                                    }}
                                    style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                                  />
                                )
                              }
                            >
                              <Form.Item
                                label="Tab Title"
                                name={[name, "tabTitle"]}
                                {...restField}
                                tooltip="Add 'Rapid Money' to show the logo. Example: About Rapid Money"
                              >
                                <Input
                                  onChange={(e) => {
                                  handleTabTitleChange(index,e.target.value)
                                  }}
                                  placeholder={`Step ${index + 1}`}
                                />
                              </Form.Item>

                              <Form.List name={[name, "questions"]}>
                                {(qFields, { add: addQ, remove: removeQ }) => (
                                  <>
                                    {qFields.map(({ key: qKey, name: qName, ...qRestField }, qIndex) => (
                                      <Collapse
                                        key={qKey}
                                        bordered={false}
                                        expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
                                        style={{ marginBottom: "20px" }}>
                                        <Collapse.Panel
                                          header={`Question ${qIndex + 1}`}
                                          key={qIndex}
                                          extra={
                                          fields.length > 1 && (
                                            <MinusCircleOutlined
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              removeQ(qName);
                                            }}
                                            style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                                          />
                                          )
                                        }>
                                          <Card
                                            key={qKey}
                                            size="small"
                                            type="inner"
                                            title={`Question ${index + 1}`}
                                            style={{ marginBottom: 16 }}
                                            extra={
                                              <MinusCircleOutlined
                                                onClick={() => removeQ(qName)}
                                                style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
                                              />
                                            }
                                          >
                                            <Form.Item
                                              label="Question"
                                              name={[qName, "question"]}
                                              {...qRestField}
                                            >
                                              <Input />
                                            </Form.Item>

                                            <Form.Item
                                              label="Answer"
                                              name={[qName, "answer"]}
                                              {...qRestField}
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
                                      onClick={() => addQ()}
                                      block
                                      style={{ marginTop: 12 }}
                                    >
                                      Add Question <PlusOutlined />
                                    </Button>
                                  </>
                                )}
                              </Form.List>
                            </Card>
                          </Collapse.Panel>
                        </Collapse>
                      )
                    })}

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      // icon={<PlusOutlined />}
                      block
                      style={{ marginTop: 12 }}
                    >
                      Add FAQ Step <PlusOutlined />
                    </Button>
                  </>
                )}
              </Form.List> */}
            </Card>
          </Col>


          {/* Testimonial Section */}
          {/* <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="Testimonial Section" style={{ marginBottom: 0 }}>
              <Form.Item label="Title" name={["testimonialSection", "title"]}> <Input /> </Form.Item>
              <Form.List name={["testimonialSection", "testimonials"]}>
                {(fields, { add, remove }) => (
                  <Card type="inner" title="Testimonials" style={{ marginBottom: 16 }}>
                    {fields.map(({ key, name, ...restField }) => (
                      <Card key={key} type="inner" title={`Testimonial ${name + 1}`} style={{ marginBottom: 16 }}>
                        <Form.Item label="Quote" name={[name, "quote"]} {...restField}> <TextArea /> </Form.Item>
                        <Form.Item label="Name" name={[name, "name"]} {...restField}> <Input /> </Form.Item>
                        <Form.Item label="Role" name={[name, "role"]} {...restField}> <Input /> </Form.Item>
                        <Form.Item label="Rating" name={[name, "rating"]} {...restField}> <Input /> </Form.Item>
                        <Form.Item label="Avatar" name={[name, "avatar"]} {...restField}> <Input /> </Form.Item>
                        <Button onClick={() => remove(name)} danger>Remove Testimonial</Button>
                      </Card>
                    ))}
                    <Button type="dashed" onClick={() => add()} block>Add Testimonial</Button>
                  </Card>
                )}
              </Form.List>
            </Card>
          </Col> */}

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

          {/* Search Engine Listing Section */}
          <Col span={24} style={{ marginBottom: 30 }}>
            <SearchEngineListingSection />
          </Col>

          {/* Submit Button */}
          <Col span={24} style={{ textAlign: "right", marginBottom: 0 }}>
            <Form.Item style={{ marginBottom: 0 }}>
              <Button type="primary" htmlType="submit">
                Update Page
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form >
    </>
  );
};

export default HomePageForm;