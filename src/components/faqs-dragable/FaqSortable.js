import React from "react";
import { Card, Button, Form, Row, Col, Input, Collapse } from "antd";
import { MinusCircleOutlined, PlusOutlined, CaretRightOutlined } from "@ant-design/icons";
import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import ReactQuill from "react-quill-new";
import reactQuillModules from "../../utilities/reactQuillModules";

const SortableQuestion = ({ id, index, field, remove, showRemoveOption, sectionIndex }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  return (
    <Row gutter={[12, 12]}>
      <Col span={24}>
        <div
          ref={setNodeRef}
          style={{
            transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
            cursor: "grab",
            transition,
            marginBottom: 12,
          }}
          {...attributes}
          {...listeners}
        >
          <Collapse
            bordered={false}
            expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
          >
            <Collapse.Panel
              header={`Question ${index + 1}`}
              extra={
                showRemoveOption && (
                  <MinusCircleOutlined
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(field.name);
                    }}
                    style={{
                      color: "#ff4d4f",
                      fontSize: 16,
                      cursor: "pointer",
                    }}
                  />
                )
              }
            >
              <Card size="small">
                <Form.Item
                  name={[field.name, "question"]}
                  label="Question"
                  rules={[{ required: true, message: "Enter question" }]}
                >
                  <Input placeholder="Enter your question" />
                </Form.Item>
                <Form.Item
                  name={[field.name, "answer"]}
                  label="Answer"
                  rules={[{ required: true, message: "Enter answer" }]}
                  valuePropName="value"
                  getValueFromEvent={(content) => content}
                >
                  <ReactQuill
                    theme="snow"
                    modules={reactQuillModules}
                    placeholder="Enter your answer"
                  />
                </Form.Item>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <i className="ri-drag-drop-line" style={{ fontSize: "18px" }}></i>
                </div>
              </Card>
            </Collapse.Panel>
          </Collapse>
        </div>
      </Col>
    </Row>
  );
};

const SortableFaqTabs = ({
  id,
  index,
  field,
  remove,
  showRemoveOption,
  data,
  setData,
  form,
  sectionIndex,
  tabTitles,
  handleTabTitleChange,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  );

  const handleQuestionDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const currentSectionQuestions = data?.faqSection?.steps?.[sectionIndex]?.questions || [];
      const items = currentSectionQuestions.map((item, idx) => ({
        id: `${sectionIndex}-${idx}`,
        ...item,
      }));

      const oldIndex = items.findIndex((item) => item?.id === active?.id);
      const newIndex = items.findIndex((item) => item?.id === over?.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const updatedItems = arrayMove(items, oldIndex, newIndex);
        const updatedQuestions = updatedItems.map(({ id, ...rest }) => rest);

        setData((prevData) => ({
          ...prevData,
          faqSection: {
            ...prevData.faqSection,
            steps: prevData.faqSection.steps.map((section, idx) =>
              idx === sectionIndex ? { ...section, questions: updatedQuestions } : section
            ),
          },
        }));

        const currentFormValues = form.getFieldValue(["faqSection", "steps"]) || [];
        const updatedFormValues = currentFormValues.map((section, idx) =>
          idx === sectionIndex ? { ...section, questions: updatedQuestions } : section
        );

        form.setFieldsValue({
          faqSection: {
            ...form.getFieldValue("faqSection"),
            steps: updatedFormValues,
          },
        });
      }
    }
  };

  const getTabTitle = () => {
    const steps = form.getFieldValue(["faqSection", "steps"]);
    return steps && steps[index] && steps[index].tabTitle
      ? steps[index].tabTitle
      : `Section ${index + 1}`;
  };

  return (
    <Row gutter={[12, 12]}>
      <Col span={24}>
        <div
          ref={setNodeRef}
          style={{
            transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
            cursor: "grab",
            transition,
            marginBottom: 24,
          }}
          {...attributes}
          {...listeners}
        >
          <Collapse
            bordered={false}
            expandIcon={({ isActive }) => <CaretRightOutlined rotate={isActive ? 90 : 0} />}
          >
            <Collapse.Panel
              header={tabTitles[index] || getTabTitle()}
              extra={
                showRemoveOption && (
                  <MinusCircleOutlined
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(field.name);
                      handleTabTitleChange(index, undefined);
                    }}
                    style={{
                      color: "#ff4d4f",
                      fontSize: 16,
                      cursor: "pointer",
                    }}
                  />
                )
              }
            >
              <Card size="small">
                <Form.Item
                  name={[field.name, "tabTitle"]}
                  label="Tab Title"
                  rules={[{ required: true, message: "Enter section title" }]}
                  tooltip="Add 'Rapid Money' to show the logo. Example: About Rapid Money"
                >
                  <Input
                    placeholder={`Section ${index + 1}`}
                    onChange={(e) => handleTabTitleChange(index, e.target.value)}
                  />
                </Form.Item>
                <Form.List name={[field.name, "questions"]}>
                  {(questionFields, { add: addQuestion, remove: removeQuestion }) => {
                    const questions = data?.faqSection?.steps?.[sectionIndex]?.questions || [];
                    const questionItems = questions.map((item, idx) => ({
                      id: `${sectionIndex}-${idx}`,
                      ...item,
                    }));

                    return (
                      <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleQuestionDragEnd}
                      >
                        <SortableContext
                          items={questionItems?.map((item) => item.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          {questionFields.map((questionField, questionIndex) => (
                            <SortableQuestion
                              key={questionField.key}
                              id={questionItems[questionIndex]?.id || `${sectionIndex}-${questionIndex}`}
                              index={questionIndex}
                              field={questionField}
                              remove={removeQuestion}
                              showRemoveOption={questionFields.length > 1}
                              sectionIndex={sectionIndex}
                            />
                          ))}
                          <Row gutter={[12, 12]}>
                            <Col span={24}>
                              <Button
                                type="dashed"
                                onClick={() => addQuestion()}
                                block
                                icon={<PlusOutlined />}
                                style={{ marginTop: 12 }}
                              >
                                Add Question
                              </Button>
                            </Col>
                          </Row>
                        </SortableContext>
                      </DndContext>
                    );
                  }}
                </Form.List>
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                  <i className="ri-drag-drop-line" style={{ fontSize: "18px" }}></i>
                </div>
              </Card>
            </Collapse.Panel>
          </Collapse>
        </div>
      </Col>
    </Row>
  );
};

const FaqSortable = ({ data, setData, form, tabTitles, handleTabTitleChange }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  );

  const sections = data?.faqSection?.steps || [];
  const sectionItems = sections.map((item, index) => ({
    id: `section-${index}`,
    ...item,
  }));

  const handleSectionDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const oldIndex = sectionItems.findIndex((item) => item?.id === active?.id);
      const newIndex = sectionItems.findIndex((item) => item?.id === over?.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const updatedItems = arrayMove(sectionItems, oldIndex, newIndex);
        const updatedSections = updatedItems.map(({ id, ...rest }) => rest);

        const updatedTabTitles = {};
        Object.keys(tabTitles).forEach((key) => {
          const oldKey = parseInt(key);
          const newKey = oldIndex === oldKey ? newIndex : newIndex === oldKey ? oldIndex : oldKey;
          updatedTabTitles[newKey] = tabTitles[oldKey];
        });

        handleTabTitleChange(-1, updatedTabTitles);

        setData((prevData) => ({
          ...prevData,
          faqSection: {
            ...prevData.faqSection,
            steps: updatedSections,
          },
        }));

        form.setFieldsValue({
          faqSection: {
            ...form.getFieldValue("faqSection"),
            steps: updatedSections,
          },
        });
      }
    }
  };

  return (
    <Col span={24} style={{ marginBottom: 30 }}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleSectionDragEnd}
      >
        <SortableContext
          items={sectionItems?.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <Form.List name={["faqSection", "steps"]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, idx) => (
                  <SortableFaqTabs
                    key={field.key}
                    id={sectionItems[idx]?.id || `section-${idx}`}
                    index={idx}
                    field={field}
                    remove={remove}
                    showRemoveOption={fields.length > 1}
                    data={data}
                    setData={setData}
                    form={form}
                    sectionIndex={idx}
                    tabTitles={tabTitles}
                    handleTabTitleChange={handleTabTitleChange}
                  />
                ))}
                <Row gutter={[12, 12]}>
                  <Col span={24}>
                    <Button
                      type="dashed"
                      onClick={() => add({ tabTitle: "", questions: [] })}
                      block
                      icon={<PlusOutlined />}
                      style={{ marginTop: 12 }}
                    >
                      Add Section
                    </Button>
                  </Col>
                </Row>
              </>
            )}
          </Form.List>
        </SortableContext>
      </DndContext>
    </Col>
  );
};

export default FaqSortable;