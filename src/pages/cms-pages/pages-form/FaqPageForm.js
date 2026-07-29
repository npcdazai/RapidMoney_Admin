// import React, { useState } from "react";
// import { Form, Input, Button, Card, Row, Col, Collapse } from "antd";
// import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
// import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
// import PageHeader from "../../../components/pageHeader";
// import FaqPageView from "../pages-view/FaqPageView";
// import UploadUtils from "../../../utilities/uploadUtils";
// import { CaretRightOutlined } from '@ant-design/icons';

// const FaqPageForm = ({ mode, formFor = {}, editLayout, title }) => {
//   const [form] = Form.useForm();
//   const [data, setData] = useState({ ...formFor?.pageData });
//   const [loading, setLoading] = useState(false);
  
//   const [tabTitles, setTabTitles] = useState({});

//   const handleSubmit = async (values) => {
//     try {
//       setLoading(true);
//       if (values.seoSetting && values.seoSetting.feature_image) {
//         values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
//       }

//       setData(data);
//       await editLayout(values);
//       setLoading(false);
//     } catch (error) {
//       console.log(error)
//       setLoading(false);
//     }
//   }

//   const handleTabTitleChange = (stepIndex, value) => {
//     setTabTitles(prev => ({
//       ...prev,
//       [stepIndex]: value
//     }));
//   };

//   if (mode === "View") {
//     return (
//       <>
//         <PageHeader title={`${title?.replace("-", " ")} Page`} />
//         <FaqPageView data={data} />
//       </>
//     );
//   }

//   return (
//     <>
//       <PageHeader title={`${title?.replace("-", " ")} Page`} />
//       <Form
//         form={form}
//         layout="vertical"
//         initialValues={data}
//         onFinish={(values) => handleSubmit(values)}
//         disabled={mode === "View"}
//         loading={loading}
//       >
//         <Row gutter={16}>
//           <Col span={24} style={{ marginBottom: 30 }}>
//             <Card title="FAQ Section" size="small" type="inner">
//               <Form.Item label="FAQ Title" name={["faqSection", "title"]}>
//                 <Input />
//               </Form.Item>

//               <Form.List name={["faqSection", "steps"]}>
//                 {(fields, { add, remove }) => (
//                   <>
//                     {fields.map(({ key, name, ...restField }, index) => {
//                       const currentTabTitle = tabTitles[index] || 
//                         form.getFieldValue(["faqSection", "steps", index, "tabTitle"]) || 
//                         `Step ${index + 1}`;

//                       return (
//                         <Collapse 
//                           key={key}
//                           bordered={false} 
//                           expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />} 
//                           style={{ marginBottom: "20px" }}
//                         >
//                           <Collapse.Panel 
//                             header={currentTabTitle} 
//                             key={index} 
//                             extra={
//                               fields.length > 1 && (
//                                 <MinusCircleOutlined
//                                   onClick={(e) => {
//                                     e.stopPropagation();
//                                     remove(name);
//                                     setTabTitles(prev => {
//                                       const newTitles = { ...prev };
//                                       delete newTitles[index];
//                                       return newTitles;
//                                     });
//                                   }}
//                                   style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
//                                 />
//                               )
//                             }
//                           >
//                             <Card
//                               size="small"
//                               type="inner"
//                               title={`Step ${index + 1}`}
//                               style={{ marginBottom: 24 }}
//                               extra={
//                                 fields.length > 1 && (
//                                   <MinusCircleOutlined
//                                     onClick={() => {
//                                       remove(name);
//                                       setTabTitles(prev => {
//                                         const newTitles = { ...prev };
//                                         delete newTitles[index];
//                                         return newTitles;
//                                       });
//                                     }}
//                                     style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
//                                   />
//                                 )
//                               }
//                             >
//                               <Form.Item
//                                 label="Tab Title"
//                                 name={[name, "tabTitle"]}
//                                 {...restField}
//                                 tooltip="Add 'Rapid Money' to show the logo. Example: About Rapid Money"
//                               >
//                                 <Input
//                                   onChange={(e) => {
//                                     handleTabTitleChange(index, e.target.value);
//                                   }}
//                                   placeholder={`Step ${index + 1}`}
//                                 />
//                               </Form.Item>

//                               <Form.List name={[name, "questions"]}>
//                                 {(qFields, { add: addQ, remove: removeQ }) => (
//                                   <>
//                                     {qFields.map(({ key: qKey, name: qName, ...qRestField }, qIndex) => (
//                                       <Collapse 
//                                         key={qKey}
//                                         bordered={false} 
//                                         expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />} 
//                                         style={{ marginBottom: "20px" }}
//                                       >
//                                         <Collapse.Panel 
//                                           header={`Question ${qIndex + 1}`} 
//                                           key={qIndex} 
//                                           extra={
//                                             qFields.length > 1 && (
//                                               <MinusCircleOutlined
//                                                 onClick={(e) => {
//                                                   e.stopPropagation();
//                                                   removeQ(qName);
//                                                 }}
//                                                 style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
//                                               />
//                                             )
//                                           }
//                                         >
//                                           <Card
//                                             size="small"
//                                             type="inner"
//                                             title={`Question ${qIndex + 1}`}
//                                             style={{ marginBottom: 16 }}
//                                             extra={
//                                               <MinusCircleOutlined
//                                                 onClick={() => removeQ(qName)}
//                                                 style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }}
//                                               />
//                                             }
//                                           >
//                                             <Form.Item
//                                               label="Question"
//                                               name={[qName, "question"]}
//                                               {...qRestField}
//                                             >
//                                               <Input placeholder="Enter your question" />
//                                             </Form.Item>

//                                             <Form.Item
//                                               label="Answer"
//                                               name={[qName, "answer"]}
//                                               {...qRestField}
//                                               style={{ marginBottom: 0 }}
//                                             >
//                                               <Input.TextArea 
//                                                 rows={3} 
//                                                 placeholder="Enter your answer"
//                                               />
//                                             </Form.Item>
//                                           </Card>
//                                         </Collapse.Panel>
//                                       </Collapse>
//                                     ))}

//                                     <Button
//                                       type="dashed"
//                                       onClick={() => addQ()}
//                                       block
//                                       style={{ marginTop: 12 }}
//                                     >
//                                       Add Question <PlusOutlined />
//                                     </Button>
//                                   </>
//                                 )}
//                               </Form.List>
//                             </Card>
//                           </Collapse.Panel>
//                         </Collapse>
//                       );
//                     })}

//                     <Button
//                       type="dashed"
//                       onClick={() => add()}
//                       block
//                       style={{ marginTop: 12 }}
//                     >
//                       Add FAQ Step <PlusOutlined />
//                     </Button>
//                   </>
//                 )}
//               </Form.List>
//             </Card>
//           </Col>

//           <Col span={24} style={{ marginBottom: 30 }}>
//             <SearchEngineListingSection />
//           </Col>

//           <Col span={24} style={{ marginBottom: 30 }}>
//             <Form.Item style={{ textAlign: "right" }}>
//               <Button type="primary" htmlType="submit">
//                 Update Page
//               </Button>
//             </Form.Item>
//           </Col>
//         </Row>
//       </Form>
//     </>
//   );
// };

// export default FaqPageForm;


import React, { useState } from "react";
import { Form, Input, Button, Card, Row, Col } from "antd";
import SearchEngineListingSection from "../../../components/SearchEngineListingSection";
import PageHeader from "../../../components/pageHeader";
import FaqPageView from "../pages-view/FaqPageView";
import UploadUtils from "../../../utilities/uploadUtils";
import FaqSortable from "../../../components/faqs-dragable/FaqSortable";

const FaqPageForm = ({ mode, formFor = {}, editLayout, title }) => {
  const [form] = Form.useForm();
  // const [data, setData] = useState({
  //   faqSection: { title: "", steps: [] },
  //   ...formFor?.pageData,
  // });
  const [data, setData] = useState({ ...formFor?.pageData });
  const [loading, setLoading] = useState(false);
  const [tabTitles, setTabTitles] = useState({});

  // useEffect(() => {
  //   // Initialize form with default values if data.faqSection.steps is empty
  //   form.setFieldsValue({
  //     faqSection: {
  //       title: data.faqSection?.title || "",
  //       steps: data.faqSection?.steps || [],
  //     },
  //   });
  // }, [data, form]);

  const handleSubmit = async (values) => {
    try {
      setLoading(true);

      if (values.seoSetting && values.seoSetting.feature_image) {
        values.seoSetting.feature_image = UploadUtils.processUploadImage(values.seoSetting.feature_image);
      }

      await editLayout(values);
      setData(values);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabTitleChange = (stepIndex, value) => {
    setTabTitles((prev) => ({
      ...prev,
      [stepIndex]: value,
    }));
  };

  if (mode === "View") {
    return (
      <>
        <PageHeader title={`${title?.replace("-", " ")} Page`} />
        <FaqPageView data={data} />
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
        // onFinish={handleSubmit}
        onFinish={(values) => handleSubmit(values)}
        disabled={mode === "View"}
        loading={loading}
      >
        <Row gutter={16}>
          <Col span={24} style={{ marginBottom: 30 }}>
            <Card title="FAQ Section" size="small" type="inner">
              <Form.Item label="FAQ Title" name={["faqSection", "title"]} rules={[{ required: true, message: "Please enter FAQ section title" }]}>
                <Input placeholder="Enter FAQ section title" />
              </Form.Item>
              <FaqSortable
                data={data}
                form={form}
                setData={setData}
                tabTitles={tabTitles}
                handleTabTitleChange={handleTabTitleChange}
              />
            </Card>
          </Col>
          <Col span={24} style={{ marginBottom: 30 }}>
            <SearchEngineListingSection />
          </Col>
          <Col span={24} style={{ marginBottom: 30 }}>
            <Form.Item style={{ textAlign: "right" }}>
              <Button type="primary" htmlType="submit" loading={loading}>
                Update Page
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </>
  );
};

export default FaqPageForm;
