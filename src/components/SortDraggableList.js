import React from "react";
import { Card, Button, Form, Row, Col } from "antd";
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

const SortableItem = ({
  id,
  index,
  renderContent,
  remove,
  showRemoveOption,
  cardTitle,
  span
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id, index });

  return (
    <Col span={span ? span : 12}>
      <Card
        size="small"
        title={`${cardTitle} ${index + 1}`}
        ref={setNodeRef}
        style={{
          transform: `translate3d(${transform?.x || 0}px, ${transform?.y || 0
            }px, 0)`,
          cursor: "grab",
          transition,
          ...attributes.style,
        }}
        {...attributes}
        {...listeners}
        hoverable={true}
        extra={
          showRemoveOption && (
            <MinusCircleOutlined onClick={() => remove(index)} />
          )
        }
      >
        {renderContent()}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <i className="ri-drag-drop-line" style={{ fontSize: "18px" }}></i>
        </div>
      </Card>
    </Col>
  );
};

const SortDraggableList = ({
  renderContent,
  setData,
  form,
  formField,
  addContent,
  showRemoveOption,
  cardTitle,
  span
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  );

  // Helper function to set nested form values
  const setNestedFormValue = (path, value) => {
    if (!Array.isArray(path)) {
      return { [path]: value };
    }

    const result = {};
    let current = result;

    for (let i = 0; i < path.length; i++) {
      const key = path[i];
      if (i === path.length - 1) {
        current[key] = value;
      } else {
        current[key] = {};
        current = current[key];
      }
    }

    return result;
  };

  // Helper function to update data state for nested fields
  const updateDataState = (updatedItems) => {
    const itemsWithoutId = updatedItems.map(({ id, ...rest }) => rest);

    if (Array.isArray(formField)) {
      // For nested fields like ["lifeAtRapidMoney", "features"]
      setData((prevData) => {
        const newData = { ...prevData };
        let current = newData;

        // Navigate to the parent object
        for (let i = 0; i < formField.length - 1; i++) {
          if (!current[formField[i]]) {
            current[formField[i]] = {};
          }
          current = current[formField[i]];
        }

        // Set the final field
        current[formField[formField.length - 1]] = itemsWithoutId;

        return newData;
      });
    } else {
      // For simple fields like "company_links"
      setData((prevData) => ({
        ...prevData,
        [formField]: itemsWithoutId,
      }));
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const oldIndex = parseInt(active.id);
      const newIndex = parseInt(over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const currentFormValues = form.getFieldValue(formField) || [];
        const updatedItems = arrayMove(currentFormValues, oldIndex, newIndex);

        // Update the data state
        updateDataState(updatedItems.map((item, index) => ({ id: index.toString(), ...item })));

        // Update form values
        const formValueUpdate = setNestedFormValue(formField, updatedItems);
        form.setFieldsValue(formValueUpdate);
      }
    }
  };

  const handleAdd = (add) => {
    add();
  };

  return (
    // <Card size="small" style={{ backgroundColor: "#fafafa" }}>
      <Form.List name={formField}>
        {(fields, { add, remove }) => {
          // Create items array from fields for drag and drop
          const dragItems = fields.map((field, index) => ({
            id: index.toString(),
            ...field,
          }));

          return (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={dragItems.map(item => item.id)}
                strategy={verticalListSortingStrategy}
              >
                {/* <div
                  style={{ display: "flex", flexDirection: "column", gap: 20 }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 20,
                      flexDirection: "row",
                      flexWrap: "wrap",
                    }}
                  > */}
                <Row gutter={[12, 12]}>
                  {fields.map((field, index) => (
                    <SortableItem
                      key={field.key}
                      id={index.toString()}
                      index={index}
                      renderContent={() => renderContent(field, index)}
                      remove={remove}
                      showRemoveOption={showRemoveOption}
                      cardTitle={cardTitle}
                      span = {span}
                    />
                  ))}
                  {/* </div> */}
                  {addContent && (
                    // <Form.Item>
                      <Button
                        type="dashed"
                        onClick={() => handleAdd(add)}
                        block
                        icon={<PlusOutlined />}
                      >
                        Add {cardTitle}
                      </Button>
                    // </Form.Item>
                  )}
                  {/* </div> */}
                </Row>
              </SortableContext>
            </DndContext>
          );
        }}
      </Form.List>
    // </Card>
  );
};

export default SortDraggableList;
