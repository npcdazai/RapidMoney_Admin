import React from "react";
import { Card, Button, Form, Row, Col, Input, Upload } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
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
import UploadUtils from "../../utilities/uploadUtils";

const { TextArea } = Input;

const SortableTeamMember = ({
  id,
  index,
  field,
  remove,
  showRemoveOption,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  return (
    <Col span={12} key={field.key}>
      <Card
        size="small"
        title={`Member ${index + 1}`}
        ref={setNodeRef}
        style={{
          transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
          cursor: "grab",
          transition,
          marginBottom: 12,
        }}
        {...attributes}
        {...listeners}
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
        <Form.Item
          name={[field.name, "image"]}
          label="Image"
          {...UploadUtils.formItemProps}
        >
          <Upload {...UploadUtils.buttonPreviewProps}>
            <UploadUtils.CardContent />
          </Upload>
        </Form.Item>

        <Form.Item
          name={[field.name, "name"]}
          label="Name"
          rules={[{ required: true, message: "Enter name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name={[field.name, "designation"]}
          label="Designation"
          rules={[{ required: true, message: "Enter designation" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name={[field.name, "linkedin"]}
          label="LinkedIn Link"
          rules={[
            { type: "url", message: "Enter valid URL" },
          ]}
        >
          <Input placeholder="https://linkedin.com/in/username" />
        </Form.Item>

        <Form.Item
          name={[field.name, "description"]}
          label="Description"
        >
          <TextArea
            rows={3}
            maxLength={300}
            placeholder="Enter a short paragraph (max 300 characters)"
            showCount
          />
        </Form.Item>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <i className="ri-drag-drop-line" style={{ fontSize: "18px" }}></i>
        </div>
      </Card>
    </Col>
  );
};

const SortableTeamSection = ({
  id,
  index,
  field,
  remove,
  showRemoveOption,
  data,
  setData,
  form,
  sectionIndex,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  );

  const handleMemberDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const currentSectionPersons = data?.ourTeam?.sections?.[sectionIndex]?.persons || [];
      const items = currentSectionPersons.map((item, idx) => ({
        id: `${sectionIndex}-${idx}`,
        ...item,
      }));

      const oldIndex = items.findIndex((item) => item?.id === active?.id);
      const newIndex = items.findIndex((item) => item?.id === over?.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const updatedItems = arrayMove(items, oldIndex, newIndex);
        const updatedPersons = updatedItems.map(({ id, ...rest }) => rest);
        
        // Update data structure
        setData((prevData) => ({
          ...prevData,
          ourTeam: {
            ...prevData.ourTeam,
            sections: prevData.ourTeam.sections.map((section, idx) => 
              idx === sectionIndex 
                ? { ...section, persons: updatedPersons }
                : section
            ),
          },
        }));

        // Update form values
        const currentFormValues = form.getFieldValue(['ourTeam', 'sections']) || [];
        const updatedFormValues = currentFormValues.map((section, idx) => 
          idx === sectionIndex 
            ? { ...section, persons: updatedPersons }
            : section
        );
        
        form.setFieldsValue({
          ourTeam: {
            ...form.getFieldValue('ourTeam'),
            sections: updatedFormValues,
          },
        });
      }
    }
  };

  return (
    <Card
      size="small"
      style={{ 
        marginBottom: 24,
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        cursor: "grab",
        transition,
      }}
      title={`Our Team Section ${index + 1}`}
      ref={setNodeRef}
      {...attributes}
      {...listeners}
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
      <Form.Item name={[field.name, "title"]}>
        <Input placeholder="Section Title" />
      </Form.Item>

      <Form.List name={[field.name, "persons"]}>
        {(personFields, { add: addPerson, remove: removePerson }) => {
          const persons = data?.ourTeam?.sections?.[sectionIndex]?.persons || [];
          const personItems = persons.map((item, idx) => ({
            id: `${sectionIndex}-${idx}`,
            ...item,
          }));

          return (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleMemberDragEnd}
            >
              <SortableContext
                items={personItems?.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                <Row gutter={[12, 12]}>
                  {personFields.map((personField, personIndex) => (
                    <SortableTeamMember
                      key={personField.key}
                      id={personItems[personIndex]?.id || `${sectionIndex}-${personIndex}`}
                      index={personIndex}
                      field={personField}
                      remove={removePerson}
                      showRemoveOption={true}
                    />
                  ))}
                </Row>
              </SortableContext>
            </DndContext>
          );
        }}
      </Form.List>

      <Form.List name={[field.name, "persons"]}>
        {(personFields, { add: addPerson }) => (
          <Button
            type="dashed"
            onClick={() => addPerson()}
            block
            icon={<PlusOutlined />}
            style={{ marginTop: 12 }}
          >
            Add Member
          </Button>
        )}
      </Form.List>

      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
        <i className="ri-drag-drop-line" style={{ fontSize: "18px" }}></i>
      </div>
    </Card>
  );
};

const OurTeam = ({ data, setData, form }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  );

  // Get sections data
  const sections = data?.ourTeam?.sections || [];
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
        
        // Update data structure
        setData((prevData) => ({
          ...prevData,
          ourTeam: {
            ...prevData.ourTeam,
            sections: updatedSections,
          },
        }));

        // Update form values
        form.setFieldsValue({
          ourTeam: {
            ...form.getFieldValue('ourTeam'),
            sections: updatedSections,
          },
        });
      }
    }
  };

  return (
    <Col span={24} style={{ marginBottom: 30 }}>
      <Card title="About Our Team Section" size="small" type="inner">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleSectionDragEnd}
        >
          <SortableContext
            items={sectionItems?.map((item) => item.id)}
            strategy={verticalListSortingStrategy}
          >
            <Form.List name={["ourTeam", "sections"]}>
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field, idx) => (
                    <SortableTeamSection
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
                    />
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
            </Form.List>
          </SortableContext>
        </DndContext>
      </Card>
    </Col>
  );
};

export default OurTeam;