
import { Card, Typography, Row, Col, List, Collapse } from "antd";
import { CaretRightOutlined } from '@ant-design/icons';

const { Paragraph, Text } = Typography;
const { Panel } = Collapse;

const renderImage = (image, alt, style) => {
    if (!image) return null;
    const imageUrl = typeof image === 'string' ? image : image?.url;
    if (!imageUrl) return null;
    return <img src={imageUrl} alt={alt} style={{ ...style, width: '100%', objectFit: 'cover', borderRadius: '4px' }} />;
};

const ProductPageView = ({ data }) => {
    if (!data || !data.pageData) return null;

    const {
        heroSection = {},
        repaymentData = {},
        productTermLoanSection = {},
        instantAccess = {},
        faqSection = {},
    } = data.pageData;

    return (
        <div style={{ padding: '24px' }}>

            {/* Hero Section */}
            <Card title={"Hero Section"} style={{ marginBottom: 24 }} size="small" type="inner">
                <Paragraph><b>Title:</b> <span dangerouslySetInnerHTML={{ __html: heroSection.title }} /> </Paragraph>
                <Row gutter={24}>
                    <Col span={14}>
                        <div style={{ marginBottom: 16 }}>
                            <strong>Descriptions:</strong>
                            <div style={{ marginTop: 8 }}>
                                {heroSection?.descriptions?.map((desc, idx) => (
                                    <p key={idx} style={{ marginBottom: 8 }}>{desc}</p>
                                ))}
                            </div>
                        </div>
                    </Col>

                    <Col span={10}>
                        {renderImage(heroSection?.image, "Hero Image")}
                    </Col>
                </Row>

            </Card>

            {/* Repayment Section */}
            <Card title={repaymentData.title || "Repayment Section"} style={{ marginBottom: 24 }} size="small" type="inner">

                <Row gutter={24}>
                    <Col span={14} className="h-full">
                        {(repaymentData.sections || []).map((section, idx) => (
                            <Card type="inner" title={section.title} key={idx} style={{ marginBottom: 16 }} size="small">
                                <List
                                    dataSource={section.items || []}
                                    renderItem={item => <List.Item style={{ padding: "6px 0", border: "none" }}>{item}</List.Item>}
                                    size="small"

                                />
                            </Card>
                        ))}
                    </Col>
                    <Col span={10}>
                        {renderImage(repaymentData.image, "Repayment Image")}
                    </Col>
                </Row>
            </Card>

            {/* Term Loans Section */}
            <Card title="Term Loans Section" style={{ marginBottom: 24 }} size="small" type="inner">
                <Paragraph><b>Title:</b> {productTermLoanSection?.termLoansTitle} </Paragraph>
                {productTermLoanSection.documentsSection && (
                    <Card type="inner" title={productTermLoanSection.documentsSection.sectionTitle || 'Documents Required'} style={{ marginBottom: 16 }} size="small">
                        <List
                            dataSource={productTermLoanSection.documentsSection.documents || []}
                            renderItem={item => (
                                <List.Item style={{ padding: "6px 0", border: "none" }}>
                                    <Paragraph><Text strong>{item.title}:</Text> {item.description}</Paragraph>
                                </List.Item>
                            )}
                            size="small"
                        />
                    </Card>
                )}
                {productTermLoanSection.eligibilitySection && (
                    <Card type="inner" title={productTermLoanSection.eligibilitySection.sectionTitle || 'Eligibility'} style={{ marginBottom: 16 }} size="small">
                        <List
                            dataSource={productTermLoanSection.eligibilitySection.items || []}
                            renderItem={item => <List.Item style={{ padding: "6px 0", border: "none" }}>{item.eligibility}</List.Item>}
                        />
                    </Card>
                )}
                {productTermLoanSection.criteriaTable && (
                    <Card type="inner" title="Loan Criteria" style={{ marginBottom: 16 }} size="small">
                        <List
                            dataSource={productTermLoanSection.criteriaTable}
                            renderItem={item => (
                                <List.Item>
                                    <Row gutter={16} style={{ width: '100%' }}>
                                        <Col span={8}><Text strong>{item.criteria}</Text></Col>
                                        <Col span={8}><Text>Min: {item.min}</Text></Col>
                                        <Col span={8}><Text>Max: {item.max}</Text></Col>
                                    </Row>
                                </List.Item>
                            )}
                            size="small"
                        />
                    </Card>
                )}
            </Card>

            {/* Instant Access Section */}
            <Card title="Instant Access" style={{ marginBottom: 24 }} size="small" type="inner">
                <Row gutter={24} align="middle">
                    <Col span={14}>
                        <Paragraph>Title: <span dangerouslySetInnerHTML={{ __html: instantAccess.description }} /></Paragraph>

                    </Col>
                    <Col span={10}>
                        {renderImage(instantAccess.image, "Instant Access")}
                    </Col>
                </Row>
            </Card>

            {/* FAQ Section */}
            {/* <Card title={faqSection.title || "Frequently Asked Questions"} style={{ marginBottom: 24 }}>
                {(faqSection.questions || []).map((q, idx) => (
                    <Card type="inner" key={idx} title={q.question} style={{ marginBottom: 10 }}>
                        <Paragraph>{q.answer}</Paragraph>
                    </Card>
                ))}
            </Card> */}

            <Card title="FAQ Steps" style={{ marginBottom: 24 }} size="small" type="inner">
                <Paragraph><b>Title:</b> {faqSection?.title}</Paragraph>
                <Collapse
                    bordered={false}
                    defaultActiveKey={0}
                    expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
                >
                    {(faqSection.questions || []).map((q, idx) => (
                        <Panel header={q.question} key={`${idx}`}>
                            <Paragraph><b>Question:</b> {q?.question}</Paragraph>
                            <Paragraph><b>Answer:</b> {q?.answer}</Paragraph>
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

export default ProductPageView; 