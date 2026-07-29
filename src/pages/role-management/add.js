import React from "react";
import PageHeader from "../../components/pageHeader";
import {
  Row,
  Col,
  Skeleton,
  Form,
  Input,
  Button,
  message,
  Spin,
  Flex,
  Card,
  Select,
  Checkbox,
  Divider,
  Typography,
  Space,
  Popconfirm,
} from "antd";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import withRouter from "../../utilities/withRouter";
import routes from "../../constants/routes";
import { UserContext } from "../../contexts/user";
import { IoMdArrowBack } from "react-icons/io";

const { TextArea } = Input;
const { Text } = Typography;

class AddRole extends React.Component {
  state = {
    mode: "add",
    loading: false,
    role: {
      loading: false,
      data: {},
    },
    permissions: {
      loading: false,
      data: [],
      modules: [],
    },
    selectedPermissions: [],
  };

  componentDidMount() {
    if (this.props.params.id !== undefined) {
      this.setState({ mode: "edit" });
      this.getRole();
    } else {
      this.setState({ mode: "add" });
    }
    this.getPermissions();
  }

  formRef = React.createRef();

  getRole = async () => {
    let api = requests();
    this.setState({
      loading: true,
      role: { ...this.state.role, loading: true },
    });
    try {
      let response = await api.get(
        endpoints.get_role + "/" + this.props.params.id,
        {},
        true
      );
      this.setState({
        loading: false,
        role: {
          ...this.state.role,
          data: response.data,
          loading: false,
        },
        selectedPermissions: response.data.permissions?.map((p) => p.id) || [],
      });
      this.formRef?.current?.setFieldsValue({
        name: response?.data?.name,
        description: response?.data?.description,
        status: response?.data?.status,
      });
    } catch (error) {
      this.setState({
        loading: false,
        role: { ...this.state.role, loading: false },
      });
      message.error("Failed to fetch role details");
    }
  };

  getPermissions = async () => {
    let api = requests();
    this.setState({
      permissions: { ...this.state.permissions, loading: true },
    });
    try {
      const [permissionsResponse, modulesResponse] = await Promise.all([
        api.get(endpoints.get_permissions, { limit: -1 }, true),
        api.get(endpoints.get_available_modules, {}, true),
      ]);

      // Handle response structure - permissions returns { data: { data: [...] } }, modules returns { data: [...] }
      const permissionsData = permissionsResponse.data?.data || [];
      const modulesData = modulesResponse.data || [];

      this.setState({
        permissions: {
          ...this.state.permissions,
          data: Array.isArray(permissionsData) ? permissionsData : [],
          modules: Array.isArray(modulesData) ? modulesData : [],
          loading: false,
        },
      });
    } catch (error) {
      console.error("Error fetching permissions:", error);
      this.setState({
        permissions: {
          ...this.state.permissions,
          data: [],
          modules: [],
          loading: false,
        },
      });
      message.error("Failed to fetch permissions");
    }
  };

  handleSubmit = async (values) => {
    // Validate minimum 1 permission is selected
    if (this.state.selectedPermissions.length === 0) {
      message.error("Please select at least one permission");
      return;
    }

    let api = requests();
    this.setState({ loading: true });
    try {
      const payload = {
        ...values,
        permissions: this.state.selectedPermissions,
      };

      if (this.state.mode === "add") {
        await api.post(endpoints.add_role, payload, true);
        // message.success("Role created successfully");
        this.props.navigate(routes.ROLES.path);
      } else {
        await api.put(
          endpoints.update_role + "/" + this.props.params.id,
          payload,
          true
        );
        // message.success("Role updated successfully");
        this.props.navigate(routes.ROLES.path);
      }
    } catch (error) {
      // console.error(error.response?.data?.message || "Operation failed");
      console.error(error);
    } finally {
      this.setState({ loading: false });
    }
  };

  handlePermissionChange = (permissionId, checked) => {
    let newSelectedPermissions = [...this.state.selectedPermissions];
    if (checked) {
      newSelectedPermissions.push(permissionId);
    } else {
      newSelectedPermissions = newSelectedPermissions.filter(
        (id) => id !== permissionId
      );
    }
    this.setState({ selectedPermissions: newSelectedPermissions });
  };

  deleteRole = async () => {
    const api = requests();
    this.setState({ loading: true });
    try {
      const response = await api.del(
        endpoints.delete_role + "/" + this.props.params.id,
        {},
        true
      );
      message.success(response.message);
      this.setState({ loading: false });
      this.props.navigate(routes.ROLES.path);
    } catch (e) {
      message.error(e.message);
      this.setState({ loading: false });
    }
  };

  handleSelectAllModule = (module, checked) => {
    const modulePermissions = Array.isArray(this.state.permissions.data)
      ? this.state.permissions.data.filter((p) => p.module === module)
      : [];
    let newSelectedPermissions = [...this.state.selectedPermissions];

    if (checked) {
      // Add all permissions from this module
      modulePermissions.forEach((permission) => {
        if (!newSelectedPermissions.includes(permission.id)) {
          newSelectedPermissions.push(permission.id);
        }
      });
    } else {
      // Remove all permissions from this module
      newSelectedPermissions = newSelectedPermissions.filter(
        (id) => !modulePermissions.find((p) => p.id === id)
      );
    }
    this.setState({ selectedPermissions: newSelectedPermissions });
  };

  isModuleSelected = (module) => {
    const modulePermissions = Array.isArray(this.state.permissions.data)
      ? this.state.permissions.data.filter((p) => p.module === module)
      : [];
    const selectedModulePermissions = modulePermissions.filter((p) =>
      this.state.selectedPermissions.includes(p.id)
    );
    return (
      selectedModulePermissions.length === modulePermissions.length &&
      modulePermissions.length > 0
    );
  };

  isModuleIndeterminate = (module) => {
    const modulePermissions = Array.isArray(this.state.permissions.data)
      ? this.state.permissions.data.filter((p) => p.module === module)
      : [];
    const selectedModulePermissions = modulePermissions.filter((p) =>
      this.state.selectedPermissions.includes(p.id)
    );
    return (
      selectedModulePermissions.length > 0 &&
      selectedModulePermissions.length < modulePermissions.length
    );
  };

  render() {
    const { role, permissions, selectedPermissions } = this.state;

    return (
      <Spin spinning={role.loading}>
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
                Edit Role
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
                Add Role
              </div>
            )
          }
        />

        <Form
          ref={this.formRef}
          layout="vertical"
          onFinish={this.handleSubmit}
          onFinishFailed={(errorInfo) => {
            console.log("Form validation failed:", errorInfo);
            message.error("Please check the form and try again");
          }}
          initialValues={{
            status: "Active",
          }}
        >
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={12}>
              <Card
                type="inner"
                title="Role Details"
                size="small"
                bodyStyle={{ padding: "24px", paddingBottom: "0px" }}
              >
                {this.state.mode === "edit" &&
                  this.state.role.data?.isSystem && (
                    <Typography.Paragraph
                      type="warning"
                      style={{ marginBottom: 16 }}
                    >
                      <strong>System Role:</strong> This is a system role. Some
                      properties may be restricted to maintain system integrity.
                    </Typography.Paragraph>
                  )}

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name="name"
                      label="Role Name"
                      rules={[
                        { required: true, message: "Please enter role name" },
                        {
                          min: 2,
                          message: "Role name must be at least 2 characters",
                        },
                      ]}
                    >
                      <Input
                        placeholder="Enter role name"
                        disabled={
                          this.state.mode === "edit" &&
                          this.state.role.data?.isSystem
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="status"
                      label="Status"
                      rules={[
                        { required: true, message: "Please select status" },
                      ]}
                    >
                      <Select
                        placeholder="Select status"
                        disabled={
                          this.state.mode === "edit" &&
                          this.state.role.data?.isSystem
                        }
                      >
                        <Select.Option value="Active">Active</Select.Option>
                        <Select.Option value="Inactive">Inactive</Select.Option>
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="description"
                  label="Description"
                  rules={[
                    {
                      max: 500,
                      message: "Description cannot exceed 500 characters",
                    },
                  ]}
                >
                  <TextArea rows={4} placeholder="Enter role description" />
                </Form.Item>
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

                      const userPermissions = user.roles.reduce(
                        (permissions, role) => {
                          if (
                            role.permissions &&
                            Array.isArray(role.permissions)
                          ) {
                            role.permissions.forEach((permission) => {
                              permissions.push(permission.slug);
                            });
                          }
                          return permissions;
                        },
                        []
                      );

                      return (
                        userPermissions.includes("roles.delete") ||
                        userPermissions.includes("*")
                      );
                    };

                    const canDelete = hasDeletePermission();

                    return (
                      <Card
                        size="small"
                        title="Delete Role"
                        style={{ marginTop: 24 }}
                        bodyStyle={{ padding: 24 }}
                        type="inner"
                      >
                        {this.state.role.data?.isSystem ? (
                          <>
                            <Typography.Paragraph
                              type="warning"
                              style={{ marginBottom: 16 }}
                            >
                              <strong>System Role:</strong> This is a system
                              role and cannot be deleted. System roles are
                              essential for the application's functionality.
                            </Typography.Paragraph>
                            <Button danger disabled>
                              Delete (System Role)
                            </Button>
                          </>
                        ) : !canDelete ? (
                          <>
                            <Typography.Paragraph
                              type="warning"
                              style={{ marginBottom: 16 }}
                            >
                              <strong>Permission Required:</strong> You don't
                              have permission to delete roles.
                            </Typography.Paragraph>
                            <Button danger disabled>
                              Delete (No Permission)
                            </Button>
                          </>
                        ) : (
                          <>
                            <Typography.Paragraph type="secondary">
                              By deleting this role, any users assigned to this
                              role will lose their permissions.
                            </Typography.Paragraph>
                            <Popconfirm
                              title="Are you sure?"
                              description="This action cannot be undone. Users assigned to this role will lose their permissions."
                              okText="Yes, Delete"
                              cancelText="Cancel"
                              onConfirm={() => {
                                this.deleteRole();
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

              {/* Dependencies Card */}
              <Card
                size="small"
                title="Permission Dependencies"
                style={{ marginTop: 24 }}
                bodyStyle={{ padding: 24 }}
                type="inner"
              >
                <Typography.Paragraph
                  type="secondary"
                  style={{ marginBottom: 16 }}
                >
                  <strong>Understanding Permission Dependencies:</strong> Some
                  permissions work better when combined with others. Here are
                  common dependency patterns:
                </Typography.Paragraph>

                <Space
                  direction="vertical"
                  style={{ width: "100%" }}
                  size="large"
                >
                  <div>
                    <Typography.Title level={5} style={{ marginBottom: 8 }}>
                      Blogs Module - Required Dependencies
                    </Typography.Title>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>
                        <strong>Create Blogs:</strong> MUST have "View Users"
                        (to assign authors) + "View Blog Categories" (to select
                        categories)
                      </li>
                      <li>
                        <strong>Update Blogs:</strong> MUST have "View Users"
                        (to modify authors) + "View Blog Categories" (to change
                        categories)
                      </li>
                      <li>
                        <strong>Delete Blogs:</strong> Should have "View Blogs"
                        (to see what you're deleting)
                      </li>
                      <li>
                        <strong>View Blogs:</strong> No additional dependencies
                        required
                      </li>
                    </ul>
                  </div>

                  <div>
                    <Typography.Title level={5} style={{ marginBottom: 8 }}>
                      Blog Categories Module - Required Dependencies
                    </Typography.Title>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>
                        <strong>Create Blog Categories:</strong> No additional
                        dependencies required
                      </li>
                      <li>
                        <strong>Update Blog Categories:</strong> Should have
                        "View Blog Categories" (to see existing categories)
                      </li>
                      <li>
                        <strong>Delete Blog Categories:</strong> MUST have "View
                        Blogs" (to check if category is used by any blogs)
                      </li>
                      <li>
                        <strong>View Blog Categories:</strong> No additional
                        dependencies required
                      </li>
                    </ul>
                  </div>

                  <div>
                    <Typography.Title level={5} style={{ marginBottom: 8 }}>
                      Users Module - Required Dependencies
                    </Typography.Title>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>
                        <strong>Create Users:</strong> MUST have "View Roles"
                        (to assign roles during creation)
                      </li>
                      <li>
                        <strong>Update Users:</strong> MUST have "View Roles"
                        (to modify role assignments)
                      </li>
                      <li>
                        <strong>Delete Users:</strong> Should have "View Users"
                        (to understand user context)
                      </li>
                      <li>
                        <strong>View Users:</strong> No additional dependencies
                        required
                      </li>
                    </ul>
                  </div>

                  <div>
                    <Typography.Title level={5} style={{ marginBottom: 8 }}>
                      Roles Module - Required Dependencies
                    </Typography.Title>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>
                        <strong>Create Roles:</strong> MUST have "View
                        Permissions" (to understand available permissions)
                      </li>
                      <li>
                        <strong>Update Roles:</strong> MUST have "View
                        Permissions" (to modify role permissions)
                      </li>
                      <li>
                        <strong>Delete Roles:</strong> MUST have "View Users"
                        (to check if role is assigned to users)
                      </li>
                      <li>
                        <strong>View Roles:</strong> No additional dependencies
                        required
                      </li>
                    </ul>
                  </div>

                  <div>
                    <Typography.Title level={5} style={{ marginBottom: 8 }}>
                      CMS Module - Required Dependencies
                    </Typography.Title>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>
                        <strong>Update CMS:</strong> Should have "View CMS" (to
                        understand current content)
                      </li>
                      <li>
                        <strong>View CMS:</strong> No additional dependencies
                        required
                      </li>
                    </ul>
                  </div>

                  <div>
                    <Typography.Title level={5} style={{ marginBottom: 8 }}>
                      Permission Priority Guide
                    </Typography.Title>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      <li>
                        <strong>MUST HAVE:</strong> These permissions are
                        essential for the feature to work properly
                      </li>
                      <li>
                        <strong>SHOULD HAVE:</strong> These permissions improve
                        functionality and user experience
                      </li>
                      <li>
                        <strong>NO DEPENDENCIES:</strong> These permissions work
                        independently
                      </li>
                    </ul>
                  </div>
                </Space>

                <Typography.Paragraph
                  type="warning"
                  style={{ marginTop: 16, marginBottom: 0 }}
                >
                  <strong>Note:</strong> These are recommendations based on
                  common use cases. You can customize permissions based on your
                  specific requirements.
                </Typography.Paragraph>
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card
                title="Permissions"
                type="inner"
                loading={permissions.loading}
                size="small"
                bodyStyle={{ padding: "24px" }}
              >
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography.Text strong>
                      Selected Permissions:{" "}
                      {this.state.selectedPermissions.length}
                    </Typography.Text>
                    {this.state.selectedPermissions.length === 0 && (
                      <Typography.Text type="warning">
                        At least 1 permission required
                      </Typography.Text>
                    )}
                  </div>
                  {/* {this.state.selectedPermissions.length === 0 && (
                  <Typography.Paragraph type="warning" style={{ marginBottom: 16 }}>
                    <strong>Required:</strong> Please select at least one permission for this role.
                  </Typography.Paragraph>
                )} */}
                  {!permissions.loading &&
                  Array.isArray(permissions.modules) &&
                  permissions.modules.length > 0 ? (
                    permissions.modules
                      .map((module) => {
                        const modulePermissions = Array.isArray(
                          permissions.data
                        )
                          ? permissions.data.filter((p) => p.module === module)
                          : [];

                        return (
                          <div key={module}>
                            <Divider orientation="left">
                              <Checkbox
                                checked={this.isModuleSelected(module)}
                                indeterminate={this.isModuleIndeterminate(
                                  module
                                )}
                                onChange={(e) =>
                                  this.handleSelectAllModule(
                                    module,
                                    e.target.checked
                                  )
                                }
                              >
                                <Text strong>{module}</Text>
                              </Checkbox>
                            </Divider>

                            <div style={{ marginLeft: 20 }}>
                              <Row gutter={[16, 8]}>
                                {modulePermissions.map((permission) => (
                                  <Col
                                    xs={24}
                                    sm={12}
                                    md={8}
                                    key={permission.id}
                                  >
                                    <Checkbox
                                      checked={selectedPermissions.includes(
                                        permission.id
                                      )}
                                      onChange={(e) =>
                                        this.handlePermissionChange(
                                          permission.id,
                                          e.target.checked
                                        )
                                      }
                                    >
                                      <div>
                                        <Text>{permission.name}</Text>
                                        <br />
                                        <Text
                                          type="secondary"
                                          style={{ fontSize: "12px" }}
                                        >
                                          {permission.description ||
                                            `${permission.action} ${permission.module}`}
                                        </Text>
                                      </div>
                                    </Checkbox>
                                  </Col>
                                ))}
                              </Row>
                            </div>
                          </div>
                        );
                      })
                      .reverse()
                  ) : !permissions.loading ? (
                    <div style={{ textAlign: "center", padding: "20px" }}>
                      <Text type="secondary">No permissions available</Text>
                    </div>
                  ) : null}
                </Space>
              </Card>
            </Col>
          </Row>

          <div className="sticky-footer">
            <Flex justify="end" style={{ paddingTop: 24 }} gap={16}>
              <Button onClick={() => this.props.navigate(-1)}>Cancel</Button>
              {this.state.mode === "edit" ? (
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={this.state.loading}
                    disabled={
                      this.state.role.data?.isSystem ||
                      this.state.selectedPermissions.length === 0
                    }
                    //   icon={<RiShieldUserLine />}
                  >
                    {this.state.role.data?.isSystem
                      ? "Update Role (System)"
                      : "Update Role"}
                  </Button>
                </Form.Item>
              ) : (
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={this.state.loading}
                    disabled={this.state.selectedPermissions.length === 0}
                    //   icon={<RiShieldUserLine />}
                  >
                    Create Role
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

AddRole.contextType = UserContext;
export default withRouter(AddRole);
