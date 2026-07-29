import React from "react";
import {
  Spin,
  Skeleton,
  Space,
  Button,
  Row,
  Col,
  Form,
  Input,
  Upload,
  Flex,
  Card,
  Radio,
  message,
  Select,
  DatePicker,
  Typography,
  Modal,
  Popconfirm,
  Tag,
  // Popover,
  Divider,
  Image,
} from "antd";
import slugify from "react-slugify";
import dayjs from "dayjs";
import PageHeader from "../../components/pageHeader";
import UploadUtils from "../../utilities/uploadUtils";
import ReactQuill from "react-quill-new";
import routes from "../../constants/routes";
import requests from "../../utilities/api";
import withRouter from "../../utilities/withRouter";
import endpoints from "../../constants/endpoints";
import { PlusOutlined } from "@ant-design/icons";
import { IoMdArrowBack } from "react-icons/io";
import reactQuillModules from "../../utilities/reactQuillModules";
import { UserContext } from "../../contexts/user";


class Blog extends React.Component {
  formRef = React.createRef();
  descriptionRef = React.createRef();
  categoryRef = React.createRef();
  state = {
    mode: "add",
    loading: false,
    formData: null,
    showExcerptForm: false,
    showVisibleDate: false,
    dateVisibleHidden: false,
    users: {
      loading: false,
      data: [],
    },
    category: {
      loading: false,
      data: [],
      selected: null,
    },
    tags: {
      loading: false,
      data: [],
    },
    blogs: {
      loading: false,
      data: [],
    },
    isModalOpen: false,
    istagModalOpen: false,
  };

  handleAddExcerpt = () => {
    this.setState((prevState) => ({
      showExcerptForm: !prevState.showExcerptForm,
    }));
  };

  //   handleAddVisibleDate = () => {
  //     this.setState((prevState) => ({
  //       showVisibleDate: !prevState.showVisibleDate,
  //     }));
  //     this.formRef?.current?.setFieldValue("visibility_date", null);
  //   };

  componentDidMount() {
    if (this.props.params?.id !== undefined) {
      this.setState({ mode: "edit" });
      this.getBlog();
    } else {
      this.setState({ mode: "add" });
    }
    this.getUsersDropdown();
    this.getCategoryDropdown();
    this.getTagsDropdown();
    this.getBlogsDropdown();
  }

  getBlog = async () => {
    let api = requests();
    this.setState({ loading: true });
    try {
      let response = await api.get(
        endpoints.get_blog + "/" + this.props.params.id,
        {},
        true
      );
      this.setState({ formData: response.data, loading: false });
      if (response?.data?.visibility_date !== null) {
        this.setState({ showVisibleDate: true });
      }
      if (response?.data?.visibility_status === true) {
        this.setState({ dateVisibleHidden: true });
      }
      this.formRef?.current?.setFieldsValue({
        ...response?.data,
        // auther: response?.data?.auther?.profile?.user_id,
        // blog_category_id: response.data?.blog_category_id,
      });
      // this.state.category.selected = response.data?.blog_category_id;

      this.setState({
        category: {
          ...this.state.category,
          //   selected: response.data?.blog_category_id,
        },
      });
    } catch (e) {
      message.error(e.message);
      this.setState({ loading: false });
    }
  };

  getUsersDropdown = async () => {
    let api = requests();
    this.setState({ users: { ...this.state.users, loading: true } });
    try {
      let response = await api.get(endpoints.get_user, { limit: -1 }, true);
      console.log("users", response);
      this.setState({
        users: {
          ...this.state.users,
          loading: false,
          data: response?.data?.data,
        },
      });
    } catch (e) {
      this.setState({ users: { ...this.state.category, loading: false } });
    }
  };

  getCategoryDropdown = async () => {
    let api = requests();
    this.setState({ category: { ...this.state.category, loading: true } });
    try {
      let response = await api.get(endpoints.get_blog_category, true);
      console.log("category", response);
      this.setState({
        category: {
          ...this.state.category,
          data: response?.data,
          loading: false,
        },
      });
    } catch (e) {
      this.setState({ category: { ...this.state.category, loading: false } });
    }
  };
  getTagsDropdown = async () => {
    let api = requests();
    this.setState({ tags: { ...this.state.tags, loading: true } });
    try {
      let response = await api.get(endpoints.get_blog_tag, true);
      console.log("tags", response);
      this.setState({
        tags: {
          ...this.state.tags,
          data: response?.data,
          loading: false,
        },
      });
    } catch (e) {
      this.setState({ tags: { ...this.state.tags, loading: false } });
    }
  };
  getBlogsDropdown = async () => {
    let api = requests();
    this.setState({ blogs: { ...this.state.blogs, loading: true } });
    try {
      let response = await api.get(endpoints.get_public_blogs, {}, true);
      // console.log("blogs", response, response?.data?.data?.filter((b) => b.id !== this.props.params.id));

      // if (this.props.params?.id !== undefined) {
      //   this.setState({
      //     blogs: {
      //       ...this.state.blogs,
      //       data: response?.data?.data?.filter((b) => b.id !== this.props.params.id),
      //       loading: false,
      //     },
      //   });
      // } else {
        this.setState({
          blogs: {
            ...this.state.blogs,
            data: response?.data?.data,
            loading: false,
          },
        });
      // }
    } catch (e) {
      this.setState({ blogs: { ...this.state.blogs, loading: false } });
    }
  };

  onFinish = async (values) => {
    let api = requests();
    this.setState({ loading: true });
    try {
      if (
        values.featuredImg &&
        ![null, undefined, ""].includes(values.featuredImg)
      ) {
        values.featuredImg = UploadUtils.processUploadImage(values.featuredImg);
      }

      values.tags = values?.tags || [];

      let response;

      if (this.state.mode === "add") {
        response = await api.post(endpoints.add_blog, values, true);
        // message.success(response.message);
        this.props.navigate(routes.BLOGS.path);
      } else if (this.state.mode === "edit") {
        let id = this.state.formData?.id;
        response = await api.put(
          endpoints.update_blog + "/" + id,
          values,
          true
        );
        message.success(response.message);
        this.props.navigate(routes.BLOGS.path);
      }
      this.setState({ loading: false });
    } catch (e) {
      message.error(e.message);
      this.setState({ loading: false });
    }
  };

  deleteBlog = async (id) => {
    const api = requests();
    this.setState({ loading: true });
    try {
      const response = await api.del(
        endpoints.delete_blog + "/" + id,
        {},
        true
      );
      message.success(response.message);
      this.setState({ loading: false });
      this.props.navigate(-1);
    } catch (e) {
      message.error(e.message);
      this.setState({ loading: false });
    }
  };

  handleChange = (values) => {
    if (![undefined, null, ""].includes(values.title)) {
      if (!this.formRef?.current?.isFieldTouched(["seo", "slug"])) {
        this.formRef.current?.setFieldValue(
          ["seo", "slug"],
          slugify(values.title)
        );
      }
      if (!this.formRef?.current?.isFieldTouched(["seo", "title"])) {
        this.formRef.current?.setFieldValue(["seo", "title"], values.title);
      }
    }
    if (![undefined, null, ""].includes(values?.description)) {
      if (!this.formRef?.current?.isFieldTouched(["seo", "metaDesc"])) {
        const descriptionText =
          this.descriptionRef?.current?.unprivilegedEditor?.getText();
        const truncatedDescription = descriptionText?.substring(0, 160);
        this.formRef.current?.setFieldValue(
          ["seo", "metaDesc"],
          truncatedDescription
        );
      }
    }
  };
  handleChangeCategory = (values) => {
    console.log(values);
    if (![undefined, null, ""].includes(values.name)) {
      if (!this.categoryRef?.current?.isFieldTouched("slug")) {
        console.log("slugify", slugify(values.name));
        this.categoryRef.current?.setFieldValue("slug", slugify(values.name));
      }
      if (!this.categoryRef?.current?.isFieldTouched(["seo", "title"])) {
        this.categoryRef.current?.setFieldValue(["seo", "title"], values.name);
      }
    }
  };

  handleCategoryChange = (value) => {
    // console.log(value);
    if (value === "add_new") {
      this.setState({ isModalOpen: true });
    } else {
      this.setState({
        category: {
          ...this.state.category,
          selected: value,
          showInput: false,
        },
      });

      //   this.formRef?.current?.setFieldsValue({ categoryId: value });
    }
  };
  handleNewCategoryNameChange = (e) => {
    this.setState({
      category: {
        ...this.state.category,
        newCategoryName: e.target.value,
      },
    });
  };

  handleSubmit = async (values) => {
    // console.log(values)
    const api = requests();
    try {
      const response = await api.post(endpoints.create_blog_category, values);
      this.getCategoryDropdown();
      // console.log('Category added successfully:', response.data);
      this.setState({ isModalOpen: false });
      this.setState({
        category: { ...this.state.category, selected: response.data.id },
      });
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  handleOk = () => {
    this.setState({ isModalOpen: false });
  };
  showModal = () => {
    this.setState({ isModalOpen: true });
  };
  handleCancel = () => {
    this.setState({ isModalOpen: false });
  };
  tagsModal = () => {
    this.setState({ istagModalOpen: true });
  };

  handleRemoveTag = (removedTag) => {
    const tags = this.formRef.current.getFieldValue("tags");
    const updatedTags = tags.filter((tag) => tag !== removedTag);
    this.formRef.current.setFieldsValue({ tags: updatedTags });
  };

  handleTagOk = () => {
    // const tagsToRemove = this.formRef.current.getFieldValue("tagsToRemove");
    const tags = this.formRef.current.getFieldValue("tags");

    this.formRef.current.setFieldsValue({ tags: tags });
    this.setState({ istagModalOpen: false });
  };

  handleTagCancel = () => {
    this.setState({ istagModalOpen: false });
  };

  parseSchemaInput = (schemaValue) => {
    const trimmed = String(schemaValue || "").trim();
    if (!trimmed) return null;

    const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
    const blocks = [];
    let match = null;

    while ((match = scriptRegex.exec(trimmed)) !== null) {
      const inner = String(match?.[1] || "").trim();
      if (inner) blocks.push(inner);
    }

    if (blocks.length) {
      const parsedBlocks = blocks.map((block) => JSON.parse(block));
      const hasInvalid = parsedBlocks.some(
        (item) => !item || typeof item !== "object"
      );

      if (hasInvalid) {
        throw new Error("Please enter valid schema JSON");
      }

      return parsedBlocks.length === 1 ? parsedBlocks[0] : parsedBlocks;
    }

    const parsed = JSON.parse(trimmed);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Please enter valid schema JSON");
    }

    return parsed;
  };

  validateSchemaJson = (_, value) => {
    if (![undefined, null, ""].includes(value)) {
      try {
        this.parseSchemaInput(value);
      } catch (error) {
        return Promise.reject(
          new Error(error?.message || "Please enter valid schema JSON")
        );
      }
    }
    return Promise.resolve();
  };

  handleSchemaUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = String(event?.target?.result || "");
        const parsed = this.parseSchemaInput(text);
        this.formRef?.current?.setFieldValue(
          ["seo", "schemaData"],
          JSON.stringify(parsed, null, 2)
        );
        message.success("Schema JSON uploaded successfully");
      } catch (error) {
        message.error(
          error?.message || "Invalid JSON file. Please upload a valid schema file."
        );
      }
    };
    reader.readAsText(file);
    return Upload.LIST_IGNORE;
  };

  render() {
    return (
      <Spin spinning={this.state.loading}>
        <PageHeader
          title={
            this.state.mode === "loading" ? (
              <Skeleton.Input active={true} />
            ) : this.state.mode === "edit" ? (
              <div className="d-flex align-items-center">
                <Button
                  type="text"
                  size="small"
                  style={{ width: 32, height: 32, marginRight: 5 }}
                  onClick={() => this.props.navigate(-1)}
                >
                  <IoMdArrowBack size={20} />
                </Button>
                Edit a blog
              </div>
            ) : (
              <div className="d-flex align-items-center">
                <Button
                  type="text"
                  size="small"
                  style={{ width: 32, height: 32, marginRight: 5 }}
                  onClick={() => this.props.navigate(-1)}
                >
                  <IoMdArrowBack size={20} />
                </Button>
                Add a blog
              </div>
            )
          }
        />
        <Form
          ref={this.formRef}
          onFinish={this.onFinish}
          onFinishFailed={(error) => console.log(error)}
          onValuesChange={this.handleChange}
          layout="vertical"
        >
          <Row gutter={[32, 24]} style={{ margin: 0, marginTop: 24 }}>
            <Col md={{ span: 16 }}>
              <Card
                size="small"
                type="inner"
                bodyStyle={{ padding: 24, paddingBottom: 0 }}
                title="Blog Details"
              >
                <Form.Item
                  label="Title"
                  name="title"
                  rules={[
                    {
                      required: true,
                      message: "Please add title of blog!",
                    },
                  ]}
                >
                  <Input />
                </Form.Item>
                <Form.Item
                  label="Description"
                  name="description"
                  rules={[
                    {
                      required: true,
                      message: "Please add description of blog!",
                    },
                  ]}
                >
                  <ReactQuill ref={this.descriptionRef} theme="snow" rows={4} modules={reactQuillModules} />
                </Form.Item>
              </Card>

              <Card
                type="inner"
                size="small"
                style={{ marginTop: 24 }}
                bodyStyle={{ padding: 24, paddingBottom: 0 }}
                title="Related Blogs"
              >
                <Form.Item name="relatedBlogs">
                  <Select
                    mode="multiple"
                    allowClear
                    maxTagCount={3}
                    style={{
                      width: "100%",
                    }}
                    placeholder="Select related blogs"
                    size="large"
                    options={this.state.blogs?.data?.map((b) => ({
                      label: (
                        <Flex align="center" gap={8}>
                          <Image
                            width={40}
                            src={b?.featuredImg?.[0]?.url}
                            fallback="data:image/png;base64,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"
                            preview={false}
                            // className="table-cell-product-image"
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
                    loading={this.state.blogs?.loading}
                    disabled={this.state.blogs?.loading}
                  />
                </Form.Item>
              </Card>

              <Card
                size="small"
                title="Search Engine Listing"
                bodyStyle={{
                  paddingTop: 24,
                  paddingLeft: 16,
                  paddingRight: 16,
                  paddingBottom: 0,
                }}
                type="inner"
                style={{ marginTop: 24 }}
              >
                <Row gutter={16} style={{ margin: 0 }}>
                  <Col span={24}>
                    <Form.Item noStyle shouldUpdate>
                      {({ getFieldValue }) => {
                        let seo_title = getFieldValue(["seo", "title"]) ?? "";
                        let seo_description =
                          getFieldValue(["seo", "metaDesc"]) ?? "";
                        let seo_url = getFieldValue(["seo", "slug"]) ?? "";

                        return (
                          <>
                            <div style={{ marginBottom: 10 }}>
                              <div
                                style={{
                                  color: "#1a0dab",
                                  fontSize: 15,
                                }}
                              >
                                {[
                                  seo_title.substring(0, 69),
                                  seo_title.length > 70 ? "..." : "",
                                ].join("")}
                              </div>
                              <a
                                style={{
                                  color: "#006621",
                                  fontSize: 12,
                                }}
                                rel="noreferrer"
                                target="_blank"
                                href={[
                                  process.env.REACT_APP_SITE_URL,
                                  "blogs",
                                  seo_url,
                                ].join("/")}
                              >
                                {[
                                  process.env.REACT_APP_SITE_URL,
                                  "blogs",
                                  seo_url,
                                ].join("/")}
                              </a>
                              <div
                                style={{
                                  color: "#545454",
                                  fontSize: 10,
                                }}
                              >
                                {[
                                  seo_description.substring(0, 319),
                                  seo_description.length > 320 ? "..." : "",
                                ].join("")}
                              </div>
                            </div>
                          </>
                        );
                      }}
                    </Form.Item>
                  </Col>
                  <Col md={{ span: 24 }}>
                    <Form.Item name={["seo", "title"]} label="Meta Title">
                      <Input
                        count={{
                          show: true,
                          max: 70,
                        }}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      name={["seo", "metaDesc"]}
                      label="Meta Description"
                    >
                      <Input.TextArea arows={3} maxLength={160} showCount />
                    </Form.Item>
                  </Col>
                  <Col md={{ span: 24 }}>
                    <Form.Item
                      name={["seo", "slug"]}
                      label="URL handle"
                      rules={[{ required: true }]}
                    >
                      <Input
                        styles={{
                          prefix: {
                            marginRight: 0,
                          },
                        }}
                        prefix={[process.env.REACT_APP_SITE_URL, "blogs/"].join(
                          "/"
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      name={["seo", "schemaData"]}
                      label="Schema JSON-LD"
                      extra="Paste valid schema JSON or upload a .json file."
                      rules={[{ validator: this.validateSchemaJson }]}
                    >
                      <Input.TextArea
                        rows={8}
                        placeholder='{"@context":"https://schema.org","@type":"Article"}'
                      />
                    </Form.Item>
                    <Flex justify="space-between" style={{ marginBottom: 24 }}>
                      <Upload
                        accept=".json,application/json"
                        showUploadList={false}
                        beforeUpload={this.handleSchemaUpload}
                      >
                        <Button>Select JSON File</Button>
                      </Upload>
                      <Button
                        onClick={() =>
                          this.formRef?.current?.setFieldValue(
                            ["seo", "schemaData"],
                            ""
                          )
                        }
                      >
                        Clear
                      </Button>
                    </Flex>
                  </Col>
                </Row>
              </Card>

              {this.state.mode === "edit" ? (
                <UserContext.Consumer>
                  {(context) => {
                    const { user } = context;
                    
                    // Check if user has delete permission
                    const hasDeletePermission = () => {
                      if (!user || !user.roles || user.roles.length === 0) {
                        return false;
                      }
                      
                      const userPermissions = user.roles.reduce((permissions, role) => {
                        if (role.permissions && Array.isArray(role.permissions)) {
                          role.permissions.forEach(permission => {
                            permissions.push(permission.slug);
                          });
                        }
                        return permissions;
                      }, []);
                      
                      return userPermissions.includes('blogs.delete') || userPermissions.includes('*');
                    };
                    
                    const canDelete = hasDeletePermission();
                    
                    return (
                      <Card
                        size="small"
                        title="Delete Blog"
                        style={{ marginTop: 24 }}
                        bodyStyle={{ padding: 24 }}
                        type="inner"
                      >
                        {!canDelete ? (
                          <>
                            <Typography.Paragraph type="warning" style={{ marginBottom: 16 }}>
                              <strong>Permission Required:</strong> You don't have permission to delete blogs.
                            </Typography.Paragraph>
                            <Button danger disabled>
                              Delete (No Permission)
                            </Button>
                          </>
                        ) : (
                          <>
                            <Typography.Paragraph type="secondary">
                              By deleting this blog, any data associated with this blog
                              will be permanently deleted.
                            </Typography.Paragraph>
                            <Popconfirm
                              title="Are you sure?"
                              okText="Yes"
                              cancelText="No"
                              onConfirm={() => {
                                this.deleteBlog(this.state.formData?.id);
                              }}
                            >
                              <Button danger>Delete</Button>
                            </Popconfirm>
                          </>
                        )}
                      </Card>
                    );
                  }}
                </UserContext.Consumer>
              ) : null}
            </Col>
            <Col md={{ span: 8 }}>
              <Card
                size="small"
                title="Visibility"
                bodyStyle={{ padding: 24, paddingBottom: 0 }}
                type="inner"
              >
                <Form.Item
                  name="status"
                  rules={[
                    {
                      required: true,
                      message: "Please select visibility of blog!",
                    },
                  ]}
                  initialValue={"Visible"}
                >
                  <Radio.Group
                  // onChange={(e) => {
                  //   // const value = e.target.value === "true" ? true : false;
                  //   // console.log(e.target.value === "true"? true : false)
                  //   this.setState({ dateVisibleHidden: e.target.value });
                  // }}
                  // value={
                  //   this.state.mode === "edit"
                  //     ? this.state.formData?.visibility_status
                  //       ? this.state.formData.visibility_status.toString()
                  //       : "true"
                  //     : undefined
                  // }
                  >
                    <Space direction="vertical">
                      <Radio value="Visible">Visible</Radio>
                      <Radio value="Hidden">Hidden</Radio>
                    </Space>
                  </Radio.Group>
                </Form.Item>

                <Form.Item
                  label="Publish Date"
                  name="publishedAt"
                  getValueProps={(value) => ({
                    value: value ? dayjs(value) : null,
                  })}
                  getValueFromEvent={(date) => date ? date.toISOString() : null}
                >
                  <DatePicker
                    showTime
                    format="DD MMM YYYY HH:mm"
                    style={{ width: "100%" }}
                    placeholder="Select publish date"
                  />
                </Form.Item>

                {/* {this.state.showVisibleDate &&
                    this.state.dateVisibleHidden && (
                      <>
                        <Form.Item
                          label="Visible Date"
                          name="visibility_date"
                          getValueProps={(value) => ({
                            value: value ? dayjs(value, "YYYY-MM-DD") : null,
                          })}
                        >
                          <DatePicker
                            showTime
                            needConfirm={false}
                            format={"YYYY-MM-DD"}
                            // return date && date < date.isBefore(dayjs());
                            disabledDate={(date) => {
                              return date && date < dayjs().startOf("day");
                            }}
                          />
                        </Form.Item>
                      </>
                    )}
                  {this.state.dateVisibleHidden && (
                    <p
                      className="underline"
                      onClick={this.handleAddVisibleDate}
                    >
                      {this.state.showVisibleDate
                        ? "Clear Date"
                        : "Set Visible Date"}
                    </p>
                  )} */}
              </Card>
              <Card
                size="small"
                title="Featured Image"
                style={{ marginTop: 24 }}
                bodyStyle={{ padding: 24, paddingBottom: 0 }}
                type="inner"
              >
                <Form.Item
                  label="Image"
                  name="featuredImg"
                  // name={["content", "image"]}
                  rules={[
                    {
                      required: true,
                      message: "Please add image of blog!",
                    },
                  ]}
                  {...UploadUtils.formItemProps}
                >
                  <Upload {...UploadUtils.buttonPreviewProps}>
                    <UploadUtils.CardContent />
                  </Upload>
                </Form.Item>
              </Card>

              <Card
                size="small"
                title="Organization"
                style={{ marginTop: 24 }}
                bodyStyle={{ padding: 24, paddingBottom: 0 }}
                type="inner"
              >
                <Form.Item
                  label="Author"
                  name="authId"
                  rules={[
                    {
                      required: true,
                      message: "Please add author of blog!",
                    },
                  ]}
                >
                  <Select
                    style={{
                      width: "100%",
                    }}
                    options={this.state?.users?.data.map((user) => ({
                      label: `${user?.firstName} ${user?.lastName}`,
                      value: user?.id,
                      // value: user?.id,
                    }))}
                    loading={this.state.users.loading}
                  />
                </Form.Item>
                <div className="d-flex justify-content-between  align-items-center">
                  <h3>Blog Tags</h3>
                  <div
                    className="product-price underline"
                    onClick={this.tagsModal}
                    style={{ cursor: "pointer" }}
                  >
                    View all tags
                  </div>
                  <Modal
                    title="Tags"
                    visible={this.state.istagModalOpen}
                    onOk={this.handleTagOk}
                    onCancel={this.handleTagCancel}
                  >
                    <div className="">
                      <h4>Applied Tags</h4>
                      {this.formRef.current &&
                        this.formRef?.current
                          ?.getFieldValue("tags")
                          ?.map((tag) => (
                            <Tag
                              className="status-tag"
                              key={tag} // Make sure to set a unique key
                              closable
                              onClose={() => this.handleRemoveTag(tag)}
                            >
                              {tag}
                            </Tag>
                          ))}
                      <h4 className="mt30">All Tags</h4>
                      {this.state?.tags?.data.map((tag) => (
                        <Tag
                          key={tag.id} // Make sure to set a unique key
                          // closable
                          className="status-tag"
                          // onClose={(e) => {
                          //   e.preventDefault();
                          //   handleClose(tag);
                          // }}
                        >
                          {tag.name}
                        </Tag>
                      ))}
                    </div>
                  </Modal>
                </div>
                <Form.Item name="tags">
                  <Select
                    mode="tags"
                    style={{
                      width: "100%",
                    }}
                    options={this.state.tags.data.map((tag) => ({
                      label: `${tag?.name}`,
                      value: tag?.name,
                    }))}
                    tokenSeparators={[","]}
                  />
                </Form.Item>
                <Form.Item
                  label="Blog Category"
                  name="categoryId"
                  rules={[
                    {
                      required: true,
                      message: "Please select category",
                    },
                  ]}
                  // initialValue={this.state.category.selected}
                  // value={this.state.category.selected}
                >
                  <Select
                    // mode="single"
                    style={{ width: "100%" }}
                    // value={this.state.category.selected}
                    // onChange={this.handleCategoryChange}
                    popupRender={(menu) => (
                      <>
                        {menu}
                        <Divider style={{ margin: "8px 0" }} />
                        <Space style={{ padding: "0 8px 4px" }}>
                          <Button
                            type="text"
                            icon={<PlusOutlined />}
                            onClick={() => this.setState({ isModalOpen: true })}
                          >
                            Add item
                          </Button>
                        </Space>
                      </>
                    )}
                    options={this.state.category?.data.map((category) => ({
                      label: `${category?.name}`,
                      value: category?.id,
                    }))}
                    // onChange={(value) => { console.log(value); }}
                  />
                  {/* {this.state.category?.data.map((category) => (
                      <Select.Option key={category?.id} value={category?.id}>
                        {category?.name}
                      </Select.Option>
                    ))} */}
                  {/* <Select.Option key="add_new" value="add_new">
                      Add New Category
                    </Select.Option> */}
                  {/* </Select> */}
                </Form.Item>
                <Modal
                  title="Add New Blog Category"
                  open={this.state.isModalOpen}
                  // onOk={this.handleOk}
                  onCancel={() => this.setState({ isModalOpen: false })}
                  style={{ width: "400px" }}
                  footer={null}
                >
                  <Form
                    layout="vertical"
                    onFinish={this.handleSubmit}
                    onValuesChange={this.handleChangeCategory}
                    formRef={this.categoryRef}
                  >
                    <Row gutter={24} style={{ width: "calc(100% + 16px)" }}>
                      <Col span={24}>
                        <Form.Item
                          name="name"
                          label="Name"
                          rules={[{ required: true }]}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                      {/* <Col span={12}>
                            <Form.Item
                              name="slug"
                              label="Slug"
                              rules={[{ required: true }]}
                            >
                              <Input />
                            </Form.Item>
                          </Col> */}

                      <Col md={{ span: 24 }}>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) => {
                            // let seo_title =
                            //   getFieldValue(["seo", "title"]) ?? "";
                            // let seo_description =
                            //   getFieldValue(["seo", "metaDesc"]) ?? "";
                            // let seo_url = getFieldValue(["seo", "slug"]) ?? "";

                            return (
                              <Form.Item
                                name={["seo", "title"]}
                                label="Meta Title"
                              >
                                <Input
                                  count={{
                                    show: true,
                                    max: 60,
                                  }}
                                />
                              </Form.Item>
                            );
                          }}
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          name={["seo", "metaDesc"]}
                          label="Meta Description"
                        >
                          <Input.TextArea rows={3} maxLength={160} />
                        </Form.Item>
                      </Col>
                      <Col md={{ span: 24 }}>
                        <Form.Item
                          name="slug"
                          label="URL handle"
                          rules={[{ required: true }]}
                          shouldUpdate
                        >
                          <Input
                            styles={{
                              prefix: {
                                marginRight: 0,
                              },
                            }}
                            prefix={[
                              process.env.REACT_APP_SITE_URL,
                              "blogs?category=",
                            ].join("/")}
                          />
                        </Form.Item>
                        <Flex justify="end" gap={16}>
                          <Button
                            onClick={() =>
                              this.setState({ isModalOpen: false })
                            }
                          >
                            Cancel
                          </Button>
                          <Form.Item noStyle>
                            <Button type="primary" htmlType="submit">
                              Add Category
                            </Button>
                          </Form.Item>
                        </Flex>
                      </Col>
                    </Row>
                  </Form>
                </Modal>
              </Card>
            </Col>
          </Row>

          <div className="sticky-footer">
            <Flex justify="end" style={{ padding: 24 }} gap={16}>
              <Button onClick={() => this.props.navigate(-1)}>Cancel</Button>
              {this.state.mode === "edit" ? (
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={this.state.loading}
                  >
                    Edit Blog
                  </Button>
                </Form.Item>
              ) : (
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={this.state.loading}
                  >
                    Add Blog
                  </Button>
                </Form.Item>
              )}
            </Flex>
          </div>
        </Form>
      </Spin>
    );
  }
}

// Blog.contextType = UserContext;
export default withRouter(Blog);
