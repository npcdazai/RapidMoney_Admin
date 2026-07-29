import React, { Component } from "react";
import PageHeader from "../../components/pageHeader";
import {
  Spin,
  Row,
  Col,
  Form,
  Input,
  Button,
  message,
  Upload,
  Flex,
  Skeleton,
  Avatar
} from "antd";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
import FormSection from "../../components/formSection";
import withRouter from "../../utilities/withRouter";
import { IoMdArrowBack } from "react-icons/io";
import UploadUtils from "../../utilities/uploadUtils";
import { RiUser2Line } from "react-icons/ri";

export default withRouter(
  class update extends Component {
    state = {
      loading: false,
      roles: {
        loading: false,
        data: [],
      },
      user: {
        loading: false,
        data: {},
      },
    };

    componentDidMount() {
      this.getUser();
    }
    formRef = React.createRef();
    getUser = async () => {
      let api = requests();
      this.setState({
        loading: true,
        user: { ...this.state.user, loading: true },
      });
      try {
        let response = await api.get(endpoints.me, {}, true);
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
        });
      } catch (e) {
        this.setState({
          user: { ...this.state.user, loading: false },
          loading: false,
        });
      }
    };

    handleSubmit = async (values) => {
      let api = requests();
      this.setState({ loading: true });
      try {
        if (![null, undefined, ""].includes(values.profileImg)) {
          values.profileImg = UploadUtils.processUploadImage(values.profileImg);
        }
        let response = await api.put(
          endpoints.update_user_profile,
          values,
          true
        );
        message.success(response.message);
        this.getUser();
        window.location.reload();
      } catch (e) {
        // console.log(e);
        this.setState({ loading: false });
      }
    };

    render() {
      return (
        <>
          <PageHeader
            title={
              <div className="d-flex align-items-center">
                {/* <Link href='/'> */}
                <Button
                  type="text"
                  size="small"
                  style={{ width: 35, height: 35, marginRight: 5 }}
                  onClick={() => this.props.navigate(-1)}
                >
                  <IoMdArrowBack size={20} />
                </Button>
                {/* </Link> */}
                Update Profile
              </div>
            }
          />
          <Row>
            <Col span={18} offset={1}>
              <Spin spinning={this.state.loading}>
                <Form
                  layout="vertical"
                  onFinish={this.handleSubmit}
                  ref={this.formRef}
                >
                  <FormSection
                    title="Basic Information"
                    description="Basic details about the user such as name and contact"
                  >
                    <Row gutter={16} style={{ width: "calc(100% + 16px)" }}>
                      <Col span={24}>
                        <Row align="middle">
                          <Col span={4}>
                            <div style={{ marginBottom: 24 }}>
                              Profile Picture
                            </div>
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
                                          style={{
                                            border: "1px solid #eeeeee",
                                          }}
                                          src={
                                            profileImg?.[0]?.url ??
                                            profileImg?.[0]?.response?.[0]
                                              ?.url ??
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
                      </Col>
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
                      <Col span={24}>
                        <Form.Item
                          name="email"
                          label="Email"
                          rules={[
                            {
                              required: true,
                              message: "Please input your email",
                            },
                            {
                              type: "email",
                              message: "Please enter a valid email!",
                            },
                          ]}
                        >
                          <Input disabled />
                        </Form.Item>
                      </Col>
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
                    </Row>
                  </FormSection>

                  <div className="sticky-footer">
                    <Flex
                      justify="end"
                      style={{ padding: "24px 0px" }}
                      gap={16}
                    >
                      <Button onClick={() => this.props.navigate(-1)}>
                        Cancel
                      </Button>
                      <Form.Item noStyle>
                        {this.state.mode === "loading" ? (
                          <Skeleton.Button />
                        ) : (
                          <Button type="primary" htmlType="submit">
                            Update Profile
                          </Button>
                        )}
                      </Form.Item>
                    </Flex>
                  </div>
                </Form>
                {/* <Form
                layout='vertical'
                ref={this.formRef}
                onFinish={this.handleSubmit}
              >
                <FormSection
                  title='Basic Details'
                  description='Basic Details about the account holder'
                >
                  <Row gutter={16} style={{ width: "calc(100% + 16px)" }}>
                    <Col span={12}>
                      <Form.Item
                        name='first_name'
                        label='First Name'
                        rules={[{ required: true }]}
                      >
                        <Input />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name='last_name'
                        label='Last Name'
                        rules={[{ required: true }]}
                      >
                        <Input />
                      </Form.Item>
                    </Col>
                  </Row>
                </FormSection>
                <Row gutter={16}>
                  <Col span={8}>
                    <Row gutter={16}>
                      <Col span={12}></Col>
                      <Col span={12}></Col>
                    </Row>
                    <Form.Item
                      name='email'
                      label='Email'
                      rules={[{ required: true }, { type: "email" }]}
                    >
                      <Input />
                    </Form.Item>
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name='gender'
                          label='Gender'
                          rules={[{ required: true }]}
                        >
                          <Select
                            options={[
                              { value: "MALE", label: "MALE" },
                              { value: "FEMALE", label: "FEMALE" },
                              { value: "OTHER", label: "OTHER" },
                            ]}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name='marital_status'
                          label='Marital Status'
                          rules={[{ required: true }]}
                        >
                          <Select
                            options={[
                              { value: "MARRIED", label: "MARRIED" },
                              { value: "UNMARRIED", label: "UNMARRIED" },
                            ]}
                            loading={this.state.roles.loading}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                    <div className='d-flex justify-content-between'>
                      <Form.Item
                        name='dob'
                        label='Date Of Birth'
                        rules={[{ required: true }]}
                      >
                        <DatePicker format='YYYY-MM-DD' />
                      </Form.Item>
                      <Form.Item
                        name='doa'
                        label='Date Of Anniversary'
                        rules={[{ required: true }]}
                      >
                        <DatePicker format='YYYY-MM-DD' />
                      </Form.Item>
                    </div>
                    <Form.Item
                      name='note'
                      label='Note'
                      rules={[{ required: true }]}
                    >
                      <TextArea
                        rows={2}
                        style={{
                          resize: "none",
                        }}
                      />
                    </Form.Item>
                    <div className='text-right'>
                      <Form.Item noStyle>
                        <Button type='primary' htmlType='submit'>
                          Update profile
                        </Button>
                      </Form.Item>
                    </div>
                  </Col>
                </Row>
              </Form> */}
              </Spin>
            </Col>
          </Row>
        </>
      );
    }
  }
);
