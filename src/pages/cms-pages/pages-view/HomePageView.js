import React from "react";
import { Card, Typography, Row, Col, Collapse } from "antd";
import { CaretRightOutlined } from '@ant-design/icons';

const { Paragraph } = Typography;
const { Panel } = Collapse;

const renderImage = (image, alt, style) => {
  if (!image) return null;
  const imageUrl = typeof image === 'string' ? image : image?.url;
  if (!imageUrl) return null;
  return <img src={imageUrl} alt={alt} style={{ ...style, objectFit: 'cover' }} />;
};

const HomePageView = ({ data }) => {
  if (!data) return null;

  const {
    heroSlides = [],
    benefitSection = {},
    personalLoanSection = {},
    loanStep = {},
    partnerSection = {},
    newsSection = {},
    faqSection = {},
  } = data;

  return (
    <div>
      {/* Hero Slide Section */}
      <Card title="Hero Slides" style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {heroSlides?.map((slide, idx) => (
            <Col span={8} key={idx} className="h-full">
              <Card size="small" title={`Hero Slide ${idx + 1}`} type="inner">
                <Paragraph><b>Title:</b> <span dangerouslySetInnerHTML={{ __html: slide?.title }} /> </Paragraph>
                <Paragraph><b>Description:</b> {slide?.description}</Paragraph>
                <Paragraph><b>Banner Image:</b> {slide?.banner_image && <img src={slide?.banner_image} alt="banner" style={{ maxWidth: 80 }} />}</Paragraph>

              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Benefit Section */}
      <Card title={benefitSection?.title || "Benefits"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {(benefitSection?.features || []).map((feature, idx) => (
            <Col span={8} key={idx} className="h-full">
              <Card size="small" title={`Feature ${idx + 1}`} type="inner" style={{ height: '100%' }}>
                <Paragraph>
                  <b>Text:</b> {feature?.text.replace(/<br\s*\/?>/gi, " ")}
                </Paragraph>
                <Paragraph><b>Icon:</b> {feature?.icon && <img src={feature?.icon} alt="icon" style={{ maxWidth: 40 }} />}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Personal Loan Section */}
      <Card title={"Personal Loan Section"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph> <b>Title</b> : {personalLoanSection?.title}</Paragraph>
        <Paragraph> <b>Subtitle</b> : {personalLoanSection?.subtitle}</Paragraph>
        <Paragraph><b>Main Image:</b> {personalLoanSection?.mainImage && <img src={personalLoanSection.mainImage} alt="main" style={{ maxWidth: 80 }} />}</Paragraph>
        <Paragraph><b>Background Text:</b> {personalLoanSection?.backgroundText}</Paragraph>
        <Row gutter={[16, 16]}>
          {(personalLoanSection?.stats || []).map((stat, idx) => (
            <Col span={8} key={idx} className="h-full">
              <Card size="small" title={`Stat ${idx + 1}`} type="inner" style={{ height: '100%' }}>
                <Paragraph><b>Icon:</b> {stat.icon && <img src={stat.icon} alt="icon" style={{ maxWidth: 40 }} />}</Paragraph>
                <Paragraph><b>Value:</b> {stat.value}</Paragraph>
                <Paragraph><b>Label:</b> {stat.label}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Loan Step Section */}
      <Card title={loanStep?.title || "Loan Step Section"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph><b>QR Image:</b> {loanStep?.cta?.qrImage && <img src={loanStep.cta.qrImage} alt="qr" style={{ maxWidth: 60 }} />}</Paragraph>
        <Row gutter={[16, 16]}>
          {(loanStep?.steps || []).map((step, idx) => (
            <Col span={8} key={idx} className="h-full">
              <Card size="small" title={`Step ${idx + 1}`} type="inner" style={{ height: '100%' }}>
                <Paragraph><b>Title:</b> {step.title}</Paragraph>
                <Paragraph><b>Description:</b> {step.description}</Paragraph>
                <Paragraph><b>Image:</b> {step.image && <img src={step.image} alt="step" style={{ maxWidth: 40 }} />}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* Partner Section */}
      <Card title={partnerSection?.title || "Our Partners"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Row gutter={[16, 16]}>
          {(partnerSection?.partners || []).map((partner, idx) => (
            <Col span={12} key={idx} className="h-full">
              <Card size="small" title={`Partner ${idx + 1}`} type="inner" style={{ height: '100%' }}>
                <Paragraph><b>Logo:</b> {partner?.logo && <img src={partner.logo} alt="logo" style={{ maxWidth: 40 }} />}</Paragraph>
                <Paragraph><b>Description:</b> {partner?.description}</Paragraph>
                <Paragraph><b>Link:</b> <a href={partner?.link} target="_blank" rel="noopener noreferrer">{partner?.link}</a></Paragraph>
                <Paragraph><b>Button Label:</b> {partner?.buttonLabel}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* News Section */}
      <Card title={newsSection?.sectionTitle || "News & Articles"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph>Blogs</Paragraph>
        <Row gutter={[16, 16]}>
          {(newsSection?.relatedBlogsData || []).map((blog, idx) => (
            <Col span={8} key={idx} className="h-full">
              <Card
                hoverable
                cover={renderImage(blog?.image, blog?.title, { height: 150, width: '100%' })}
                size="small"
                type="inner"
                style={{ height: '100%' }}
              >
                <Card.Meta
                  title={<a href={`${process.env.REACT_APP_CUSTOMER_SITE_URL}/blog/${blog.slug}`} target="_blank" rel="noopener noreferrer">{blog.title}</a>}
                  description={`${blog?.authorName} - ${new Date(blog?.date).toLocaleDateString()}`}
                />
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* FAQ Steps Section */}
      {/* <Card title="FAQ Steps" style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph><b>Title:</b> {faqSection?.title}</Paragraph>
        {faqSection && faqSection?.steps?.map((step, idx) => (
          <Card title={step?.tabTitle} type="inner" style={{ marginBottom: 16 }} key={idx} size="small">
            <div>
              {(step?.questions || []).map((q, qIdx) => (
                <Card type="inner" size="small" title={`Question ${qIdx + 1}`} style={{ marginBottom: 12 }} key={qIdx}>
                  <Paragraph><b>Question:</b> {q?.question}</Paragraph>
                  <Paragraph><b>Answer:</b> {q?.answer}</Paragraph>
                </Card>
              ))}
            </div>
          </Card>
        ))}
      </Card> */}
      <Card title="FAQ Steps" style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph><b>Title:</b> {faqSection?.title}</Paragraph>

        <Collapse
          // accordion
          bordered={false}
          defaultActiveKey={0}
          expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
        >
          {faqSection && faqSection?.steps?.map((step, idx) => (
            <Panel header={step?.tabTitle || `Step ${idx + 1}`} key={`step-${idx}`}>
              <Collapse bordered={false}
                defaultActiveKey={0}
                expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
              >
                {step?.questions?.map((q, qIdx) => (
                  <Panel header={`Question ${qIdx + 1}`} key={`q-${idx}-${qIdx}`}>
                    <Paragraph><b>Question:</b> {q?.question}</Paragraph>
                    <Paragraph><b>Answer:</b> {q?.answer}</Paragraph>
                  </Panel>
                ))}
              </Collapse>
            </Panel>
          ))}
        </Collapse>
      </Card>

      {/* Promo Section */}
      {/* <Card title={"Promo Section"} style={{ marginBottom: 24 }} size="small" type="inner">
        <Paragraph><b>Title:</b> {promoSection?.title}</Paragraph>
        <Paragraph>
          <b>Main Image:</b> {promoSection?.image && <img src={promoSection?.image} alt="promo" style={{ maxWidth: 80 }} />}
        </Paragraph>
      </Card> */}
    </div>
  );
};

export default HomePageView;
