import React from "react";
import PageHeader from "../../../components/pageHeader";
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
  Avatar,
  Card,
  Upload,
  Select,
} from "antd";
import requests from "../../../utilities/api";
import endpoints from "../../../constants/endpoints";
import withRouter from "../../../utilities/withRouter";
import routes from "../../../constants/routes";
import { UserContext } from "../../../contexts/user";
// import AuthChecker from "../../../components/authChecker";
// import UploadUtils from "../../../utilities/uploadUtils";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { IoMdArrowBack } from "react-icons/io";
import UploadUtils from "../../../utilities/uploadUtils";
import { RiUser2Line } from "react-icons/ri";
dayjs.extend(relativeTime);

class AddUser extends React.Component {
  state = {
    mode: "add",
    loading: false,
    roles: {
      loading: false,
      data: [],
    },
    user: {
      loading: false,
      data: {},
    },
    editMode: false,
    editingActivityId: null,
    showCommentProducts: false,
    showCommentProductsID: null,
    checkUserRole: null,
    currentUserRole: null,
    showPermissionModal: false,
    permissions: {
      loading: false,
      all: [],
      activeRolePermissions: [],
    },
    selectedRoleID: null,
    newPermissions: null,
    selectAllPermissions: [],
    selectedRolePermisssion: [],
    selectedRoleIds: [],
  };
  componentDidMount() {
    if (this.props.params.id !== undefined) {
      this.setState({ mode: "edit" });
      // if (this.context.user?.permissions.includes(roleAndPermiission.AdminUserManagement.update)) {
      this.getUser();
      this.setState({ checkUserRole: this.context.user?.roles });
      // }
    } else {
      this.setState({ mode: "add" });
    }
    this.getRoles();
  }
  formRef = React.createRef();
  permissionFormRef = React.createRef();

  getRoles = async () => {
    let api = requests();
    this.setState({
      roles: { ...this.state.roles, loading: true },
    });
    try {
      let response = await api.get(endpoints.get_roles, { limit: -1 }, true);
      this.setState({
        roles: {
          ...this.state.roles,
          data: response.data?.data || [],
          loading: false,
        },
      });
    } catch (error) {
      this.setState({
        roles: { ...this.state.roles, loading: false },
      });
      message.error("Failed to fetch roles");
    }
  };

  getUser = async () => {
    let api = requests();
    this.setState({
      loading: true,
      user: { ...this.state.user, loading: true },
    });
    try {
      let response = await api.get(
        endpoints.get_user + "/" + this.props.params.id,
        {},
        true
      );
      this.setState({
        loading: false,
        user: {
          ...this.state.user,
          data: response.data,
          loading: false,
        },
      });
      this.formRef?.current?.setFieldsValue({
        firstName: response?.data?.firstName,
        lastName: response?.data?.lastName,
        email: response?.data?.email,
        profileImg: response?.data?.profileImg,
        bio: response?.data?.bio,
        status: response?.data?.status,
        roleIds: response?.data?.roles?.map((role) => role.id) || [],
      });
      this.setState({
        selectedRoleIds: response?.data?.roles?.map((role) => role.id) || [],
      });
    } catch (e) {
      console.error(e);
      this.setState({
        user: { ...this.state.user, loading: false },
        loading: false,
      });
    }
  };

  handleSubmit = async (values) => {
    let api = requests();
    this.setState({ loading: true });
    if (![null, undefined, ""].includes(values.profileImg)) {
      values.profileImg = UploadUtils.processUploadImage(values.profileImg);
    }

    // Add roleIds to the payload
    const payload = {
      ...values,
      roleIds: Array.isArray(this.state.selectedRoleIds)
        ? this.state.selectedRoleIds
        : [this.state.selectedRoleIds],
    };

    try {
      if (this.state.mode === "add") {
        let response = await api.post(endpoints.add_user, payload, true);
        console.log(response);
        // message.success("User created successfully");
        this.props.navigate(routes.USERS.path);
      } else if (this.state.mode === "edit") {
        let response = await api.put(
          endpoints.update_user + "/" + this.props.params.id,
          payload,
          true
        );

        console.log(response);
        // message.success("User updated successfully");
        this.props.navigate(routes.USERS.path);
      }
    } catch (e) {
      // message.error(e.response?.data?.message || e.message);
      console.error(e);
      this.setState({ loading: false });
    }
  };

  render() {
    return (
      <>
        {/* <AuthChecker
          permissions={
            this.state.mode === "loading"
              ? [roleAndPermiission.AdminUserManagement.create, roleAndPermiission.AdminUserManagement.update]
              : this.state.mode === "edit"
                ? [roleAndPermiission.AdminUserManagement.update]
                : [roleAndPermiission.AdminUserManagement.create]
          }
          redirectTo={-1}
        > */}
        <Spin spinning={this.state.loading}>
          {/* <Row> */}
          {/* <Col span={16} offset={4}> */}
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
                  Update an user
                </div>
              ) : (
                <div className="d-flex align-items-center">
                  <Button
                    type="text"
                    size="small"
                    style={{ width: 35, height: 35, marginRight: 5 }}
                    onClick={() => this.props.navigate(-1)}
                  >
                    <IoMdArrowBack size={20} />
                  </Button>
                  Add a user
                </div>
              )
            }
          />

          {/* <Form
                  layout='vertical'
                  onFinish={this.handleSubmit}
                  ref={this.formRef}
                  scrollToFirstError
                > */}
          <Form
            layout="vertical"
            // labelCol={{
            //   span: 6,
            //   style: {
            //     textAlign: "start",
            //   },
            // }}
            // wrapperCol={{
            //   span: 10,
            // }}
            onFinish={this.handleSubmit}
            ref={this.formRef}
            onValuesChange={this.handleChange}
            scrollToFirstError
          >
            <Row gutter={[32, 24]} style={{ margin: 0 }}>
              <Col span={16}>
                <Card
                  size="small"
                  type="inner"
                  title="Basic Information"
                  style={{ marginBottom: 24 }}
                  bodyStyle={{
                    paddingTop: 24,
                    paddingInline: 18,
                    paddingBottom: 0,
                  }}
                >
                  {this.state.mode === "edit" ? (
                    <Row align="middle">
                      <Col span={4}>
                        <div style={{ marginBottom: 24 }}>Profile Picture</div>
                      </Col>
                      <Col span={10}>
                        <Form.Item noStyle shouldUpdate>
                          {({ getFieldValue }) => {
                            let profileImg = getFieldValue("profileImg");
                            return (
                              <Flex gap={16} align="center">
                                <div style={{ marginBottom: 24 }}>
                                  {![null, undefined, []].includes(
                                    profileImg
                                  ) && profileImg.length > 0 ? (
                                    <Avatar
                                      style={{ border: "1px solid #eeeeee" }}
                                      src={
                                        profileImg?.[0]?.url ??
                                        profileImg?.[0]?.response?.[0]?.url ??
                                        null
                                      }
                                      size={64}
                                    ></Avatar>
                                  ) : (
                                    <Avatar
                                      style={{
                                        border: "1px dashed #eeeeee",
                                        background: "#fff",
                                        color: "#e3e6e9",
                                      }}
                                      size={64}
                                      icon={<RiUser2Line />}
                                    ></Avatar>
                                  )}
                                </div>
                                <Form.Item
                                  name="profileImg"
                                  // label='Profile Picture'
                                  {...UploadUtils.formItemProps}
                                >
                                  <Upload {...UploadUtils.buttonTypeProps}>
                                    <Button>Upload</Button>
                                  </Upload>
                                </Form.Item>
                              </Flex>
                            );
                          }}
                        </Form.Item>
                      </Col>
                    </Row>
                  ) : null}
                  <Row gutter={12} style={{ margin: 0 }}>
                    <Col span={12}>
                      <Form.Item
                        name="firstName"
                        label="First Name"
                        rules={[
                          {
                            required: true,
                            message: "Please enter your first name!",
                          },
                          {
                            pattern: /^[A-Za-z\s]+$/,
                            message: "Please enter a valid first name!",
                          },
                        ]}
                      >
                        <Input />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name="lastName"
                        label="Last Name"
                        rules={[
                          {
                            required: true,
                            message: "Please enter your last name!",
                          },
                          {
                            pattern: /^[A-Za-z\s]+$/,
                            message: "Please enter a valid last name!",
                          },
                        ]}
                      >
                        <Input />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                          {
                            required: true,
                            message: "Please enter your email",
                          },
                          {
                            type: "email",
                            message: "Please enter a valid email!",
                          },
                          {
                            validator: (_, value) => {
                              const forbiddenChars =
                                /[+*!#$%^&()={}[\]:;'"<>,?/|\\~`]/;
                              if (value && forbiddenChars.test(value)) {
                                return Promise.reject(
                                  "Email cannot contain special characters like +, *, !, #, $, etc."
                                );
                              }
                              return Promise.resolve();
                            },
                          },
                        ]}
                      >
                        <Input disabled={this.state.mode === "edit"} />
                      </Form.Item>
                    </Col>
                    {this.state.mode === "edit" && (
                      <Col span={12}>
                        <Form.Item
                          name="status"
                          label="Status"
                          rules={[
                            {
                              required: true,
                              message: "Please select a status!",
                            },
                          ]}
                        >
                          <Select
                            options={[
                              { label: "Active", value: "Active" },
                              { label: "Inactive", value: "Inactive" },
                            ]}
                            placeholder="Status"
                          />
                        </Form.Item>
                      </Col>
                    )}
                    {this.state.mode === "edit" && (
                      <Col span={24}>
                        <Form.Item name="bio" label="Bio">
                          <Input.TextArea
                            autoSize={{ minRows: 3, maxRows: 5 }}
                            placeholder="Type user bio here"
                            maxLength={500}
                            showCount
                          />
                        </Form.Item>
                      </Col>
                    )}
                    <Col span={24}>
                      <Form.Item
                        name="roleIds"
                        label="Roles"
                        rules={[
                          {
                            required: true,
                            message: "Please select at least one role",
                          },
                        ]}
                        hidden={this.state.mode === 'edit' && this.state.user.data?.roles?.some(role => role.name === 'Super Admin' || role.name === 'Admin')}
                      >
                        <Select
                          // mode="multiple"
                          placeholder="Select roles"
                          options={this.state.roles.data.filter(role => role.name !== 'Super Admin' && role.name !== 'Admin').map((role) => ({
                            label: role.name,
                            value: role.id,
                            // disabled:
                            //   role.isSystem &&
                            //   (role.name === "Super Admin" ||
                            //     role.name === "Admin"),
                          }))}
                          loading={this.state.roles.loading}
                          onChange={(values) =>
                            this.setState({ selectedRoleIds: values })
                          }
                          value={this.state.selectedRoleIds}
                        />
                      </Form.Item>
                    </Col>
                    {/* {this.state.mode === "edit" &&

                        <AuthChecker
                          permissions={[roleAndPermiission.AdminUserManagement.update, roleAndPermiission.AdminUserManagement.create]}
                        >
                          <Col span={12}>
                            <Flex style={{ height: "100%" }} align="center">
                              <Popconfirm
                                title="Sync Current User with Auth0"
                                description="Are you sure you want to sync the current user's details with Auth0?"
                                onConfirm={() => {
                                  this.handleSyncUserInAuth0();
                                }}
                                okText="Yes"
                                cancelText="No"
                              >
                                <Button icon={<SiAuth0 size={16} />} >Sync User with Auth0</Button>
                              </Popconfirm>
                            </Flex>
                          </Col>
                        </AuthChecker>
                      } */}
                  </Row>
                </Card>
              </Col>
            </Row>
            <div className="sticky-footer">
              <Flex justify="end" style={{ padding: "24px 18px" }} gap={16}>
                <Button onClick={() => this.props.navigate(-1)}>Cancel</Button>
                <Form.Item noStyle>
                  {this.state.mode === "loading" ? (
                    <Skeleton.Button />
                  ) : this.state.mode === "edit" ? (
                    <Button type="primary" htmlType="submit">
                      Update User
                    </Button>
                  ) : (
                    <Button type="primary" htmlType="submit">
                      Add User
                    </Button>
                  )}
                </Form.Item>
              </Flex>
            </div>
          </Form>
        </Spin>
        {/* </AuthChecker> */}
      </>
    );
  }
}
AddUser.contextType = UserContext;
export default withRouter(AddUser);
