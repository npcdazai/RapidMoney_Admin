import React from "react";
import { Card, Collapse, Form, Input, Button, Row, Col } from "antd";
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

const { TextArea } = Input;

const SortableQuestion = ({ id, index, field, remove, showRemoveOption }) => {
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
              key={index}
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
                >
                  <TextArea rows={3} placeholder="Enter your answer" />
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

const QuestionSortable = ({ setData, form }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const currentQuestions = form.getFieldValue(["faqSection", "questions"]) || [];
      const questionItems = currentQuestions.map((item, idx) => ({
        id: `question-${idx}`,
        ...item,
      }));

      const oldIndex = questionItems.findIndex((item) => item.id === active.id);
      const newIndex = questionItems.findIndex((item) => item.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const updatedItems = arrayMove(questionItems, oldIndex, newIndex);
        const updatedQuestions = updatedItems.map(({ id, ...rest }) => rest);

        // Update setData
        setData((prevData) => ({
          ...prevData,
          faqSection: {
            ...prevData.faqSection,
            questions: updatedQuestions,
          },
        }));

        // Update form values
        form.setFieldsValue({
          faqSection: {
            ...form.getFieldValue("faqSection"),
            questions: updatedQuestions,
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
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={(form.getFieldValue(["faqSection", "questions"]) || []).map(
            (_, idx) => `question-${idx}`
          )}
          strategy={verticalListSortingStrategy}
        >
          <Form.List name={["faqSection", "questions"]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <SortableQuestion
                    key={field.key}
                    id={`question-${index}`}
                    index={index}
                    field={field}
                    remove={remove}
                    showRemoveOption={fields.length > 1}
                  />
                ))}
                <Row gutter={[12, 12]}>
                  <Col span={24}>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      style={{ marginTop: 12 }}
                    >
                      Add Question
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

export default QuestionSortable;