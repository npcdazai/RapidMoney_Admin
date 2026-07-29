import React from "react";
import { Card, Button, Form, Row, Col, Input, Select } from "antd";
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
  remove,
  showRemoveOption,
  cardTitle,
  field,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  return (
    <Card
      size="small"
      title={`${cardTitle} ${index + 1}`}
      ref={setNodeRef}
      style={{
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        cursor: "grab",
        transition,
      }}
      {...attributes}
      {...listeners}
      hoverable={true}
      extra={
        showRemoveOption && (
          <MinusCircleOutlined 
            onClick={(e) => {
              e.stopPropagation();
              remove(index);
            }} 
          />
        )
      }
    >
      <Row gutter={16} style={{ margin: 0 }}>
        <Col span={12}>
          <Form.Item
            label="Item Name"
            name={[field.name, "item_name"]}
            rules={[
              {
                required: true,
                message: "This field is required",
              },
            ]}
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Item Type"
            name={[field.name, "item_type"]}
            rules={[
              {
                required: true,
                message: "This field is required",
              },
            ]}
          >
            <Select
              options={[
                {
                  value: "link",
                  label: "Link",
                },
                {
                  value: "dropdown",
                  label: "Dropdown",
                },
              ]}
            />
          </Form.Item>
        </Col>
        
        <Form.Item
          shouldUpdate={(prevValues, currentValues) => {
            const prevType = prevValues?.header?.menus?.[index]?.item_type;
            const currentType = currentValues?.header?.menus?.[index]?.item_type;
            return prevType !== currentType;
          }}
          noStyle
        >
          {({ getFieldValue }) => {
            const type = getFieldValue(["header", "menus", index, "item_type"]);

            return (
              <>
                {type === "link" && (
                  <>
                    <Col span={12}>
                      <Form.Item
                        label="Select Link Type"
                        name={[field.name, "link_type"]}
                        rules={[
                          {
                            required: true,
                            message: "This field is required",
                          },
                        ]}
                      >
                        <Select
                          options={[
                            {
                              value: "internal",
                              label: "Internal",
                            },
                            {
                              value: "external",
                              label: "External",
                            },
                          ]}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        shouldUpdate={(prevValues, currentValues) => {
                          const prevLinkType = prevValues?.header?.menus?.[index]?.link_type;
                          const currentLinkType = currentValues?.header?.menus?.[index]?.link_type;
                          return prevLinkType !== currentLinkType;
                        }}
                        noStyle
                      >
                        {({ getFieldValue }) => {
                          const linkType = getFieldValue(["header", "menus", index, "link_type"]);
                          return (
                            <>
                              {linkType === "external" && (
                                <Form.Item
                                  label="Link Url"
                                  name={[field.name, "redirect_path"]}
                                  rules={[
                                    {
                                      required: true,
                                      message: "This field is required",
                                    },
                                  ]}
                                >
                                  <Input />
                                </Form.Item>
                              )}
                              {linkType === "internal" && (
                                <Form.Item
                                  label="Link Url"
                                  name={[field.name, "redirect_path"]}
                                  rules={[
                                    {
                                      required: true,
                                      message: "This field is required",
                                    },
                                  ]}
                                >
                                  <Input addonBefore={process.env.REACT_APP_CUSTOMER_SITE_URL || "https://example.com"} />
                                </Form.Item>
                              )}
                            </>
                          );
                        }}
                      </Form.Item>
                    </Col>
                  </>
                )}
                {type === "dropdown" && (
                  <>
                    <Form.List
                      name={[field.name, "options"]}
                    >
                      {(innerFields, { add, remove }) => {
                        if (innerFields.length === 0) {
                          innerFields.push({ key: 0, name: 0 });
                        }
                        return (
                          <>
                            {innerFields.map((innerField, indexNew) => (
                              <Row style={{ margin: 0 }} gutter={12} key={innerField.key}>
                                <Col span={6}>
                                  <Form.Item
                                    label={indexNew === 0 ? "Label" : ""}
                                    name={[innerField.name, "label"]}
                                    rules={[
                                      {
                                        required: true,
                                        message: "This field is required",
                                      },
                                    ]}
                                  >
                                    <Input />
                                  </Form.Item>
                                </Col>
                                <Col span={4}>
                                  <Form.Item
                                    label={indexNew === 0 ? "Link Type" : ""}
                                    name={[innerField.name, "link_type"]}
                                    rules={[
                                      {
                                        required: true,
                                        message: "This field is required",
                                      },
                                    ]}
                                  >
                                    <Select
                                      options={[
                                        {
                                          value: "internal",
                                          label: "Internal",
                                        },
                                        {
                                          value: "external",
                                          label: "External",
                                        },
                                      ]}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={12}>
                                  <Form.Item
                                    shouldUpdate={(prevValues, currentValues) => {
                                      const prevLinkType = prevValues?.header?.menus?.[index]?.options?.[indexNew]?.link_type;
                                      const currentLinkType = currentValues?.header?.menus?.[index]?.options?.[indexNew]?.link_type;
                                      return prevLinkType !== currentLinkType;
                                    }}
                                    noStyle
                                  >
                                    {({ getFieldValue }) => {
                                      const linkType = getFieldValue([
                                        "header",
                                        "menus",
                                        index,
                                        "options",
                                        indexNew,
                                        "link_type",
                                      ]);
                                      return (
                                        <>
                                          {linkType === "external" && (
                                            <Form.Item
                                              label={indexNew === 0 ? "Link Url" : ""}
                                              name={[innerField.name, "url"]}
                                              rules={[
                                                {
                                                  required: true,
                                                  message: "This field is required",
                                                },
                                              ]}
                                            >
                                              <Input />
                                            </Form.Item>
                                          )}
                                          {linkType === "internal" && (
                                            <Form.Item
                                              label={indexNew === 0 ? "Link Url" : ""}
                                              name={[innerField.name, "url"]}
                                              rules={[
                                                {
                                                  required: true,
                                                  message: "This field is required",
                                                },
                                              ]}
                                            >
                                              <Input addonBefore={process.env.REACT_APP_CUSTOMER_SITE_URL || "https://example.com"} />
                                            </Form.Item>
                                          )}
                                        </>
                                      );
                                    }}
                                  </Form.Item>
                                </Col>
                                <Col span={2}>
                                  <div
                                    style={{
                                      marginTop: indexNew === 0 ? 36 : 4,
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    {
                                      innerFields.length > 1 &&
                                      <MinusCircleOutlined
                                        onClick={() => {
                                          remove(innerField.name);
                                        }}
                                      />
                                    }
                                  </div>
                                </Col>
                              </Row>
                            ))}
                            <Col span={24}>
                              <Form.Item>
                                <Button
                                  type="dashed"
                                  onClick={() => add()}
                                  block
                                  icon={<PlusOutlined />}
                                >
                                  Add Options
                                </Button>
                              </Form.Item>
                            </Col>
                          </>
                        )
                      }}
                    </Form.List>
                  </>
                )}
              </>
            );
          }}
        </Form.Item>
      </Row>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <i className="ri-drag-drop-line" style={{ fontSize: "18px" }}></i>
      </div>
    </Card>
  );
};

const MenuSortable = ({ data, setData, form }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  );

  // Fixed: Check if data structure exists and provide fallback
  const menus = data?.header?.menus || [];
  const items = menus.map((item, index) => ({
    id: index.toString(),
    ...item,
  }));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      const oldIndex = items.findIndex((item) => item?.id === active?.id);
      const newIndex = items.findIndex((item) => item?.id === over?.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const updatedItems = arrayMove(items, oldIndex, newIndex);
        const updatedMenus = updatedItems.map(({ id, ...rest }) => rest);
        
        // Fixed: Update data structure correctly
        setData((prevData) => ({
          ...prevData,
          header: {
            ...prevData.header,
            menus: updatedMenus,
          },
        }));

        // Fixed: Update form values correctly
        form.setFieldsValue({
          header: {
            ...form.getFieldValue('header'),
            menus: updatedMenus,
          },
        });
      }
    }
  };

  return (
    <div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items?.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <Form.List name={['header', 'menus']}>
            {(fields, { add, remove }) => (
              <div
                style={{
                  display: "flex",
                  gap: 30,
                  flexDirection: "column",
                }}
              >
                <Row gutter={[16, 16]}>
                  {fields.map((field, index) => (
                    <Col span={24} key={field.key}>
                      <SortableItem
                        id={items[index]?.id || index.toString()}
                        index={index}
                        field={field}
                        remove={remove}
                        showRemoveOption={true}
                        cardTitle="Header Item"
                      />
                    </Col>
                  ))}
                </Row>
                {fields.length < 9 && (
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add Header Item
                    </Button>
                  </Form.Item>
                )}
              </div>
            )}
          </Form.List>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default MenuSortable;