import React, { useContext, useEffect, useState } from "react";
import {
  Form,
  Input,
  Button,
  Typography,
  Alert,
  Modal,
  Col,
  Row,
  message as antMessage,
} from "antd";
import Logo from "../images/logo-dark.png";
import requests from "../utilities/api";
import endpoints from "../constants/endpoints";
import Cookies from "js-cookie";
import { UserContext } from "../contexts/user";
import { Link, useNavigate } from "react-router-dom";
import routes from "../constants/routes";
import LoginBanner from "../images/login-banner.png";

function Login(props) {
  let api = requests();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ content: null, type: null });
  const userContext = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      setMessage({ content: null, type: null });
      let result = await api.post(endpoints.login, {
        email: values.email.toLowerCase(),
        password: values.password,
      });

      if (result.data === null && result.status === "Success") {
        Modal.success({
          title: result.message,
          content: (
            <span>
              Your account is deactivated. An activation mail has been sent to
              your email address.
            </span>
          ),
        });
      } else {
        Cookies.set("rapid-money-token", result.data.token);
        api = requests(result.data.token);
        userContext.fetchUser(result.data.token);
        // navigate(routes.DASHBOARD.path);

        antMessage.success(result.message);
      }

      setLoading(false);
    } catch (e) {
      setMessage({
        type: "error",
        message: e?.response?.data?.message,
      });
      console.error(e);
      setLoading(false);
    }
  };
  useEffect(() => {
    if (userContext.status === "loggedin") {
      navigate(routes.DASHBOARD.path);
    }
  }, [userContext, navigate]);

  return (
    <>
      <div className="login-wrapper" style={{ padding: 0 }}>
        <Row align="middle" style={{ margin: 0, padding: 0 }}>
          <Col
            span={24}
            xl={12}
            lg={24}
            md={24}
            className="login-banner-wrapper"
          >
            <img src={LoginBanner} className="login-banner" alt="logo" />
          </Col>
          <Col span={24} xl={12} lg={24} md={24} className="login-card-wrapper">
            <div className="login-card-new">
              <div className="login-form-wrapper">
                <img src={Logo} alt="logo" className="img-fluid logo"></img>
                <Typography.Title level={3} className="mt30">
                  Log in to your account
                </Typography.Title>
                <Typography.Text type="secondary" className="welcome-title">
                  Welcome back! Please enter your details.
                </Typography.Text>
              </div>
              {Object.values(message).filter((v) => v !== null).length > 0 ? (
                <Alert {...message} className="mt20" />
              ) : null}

              <Form layout="vertical" onFinish={handleSubmit}>
                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[
                    { required: true },
                    {
                      type: "email",
                      message: "Please enter a valid email!",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your email address"
                    disabled={loading}
                    size="large"
                  />
                </Form.Item>
                <Form.Item
                  name="password"
                  className="password-field"
                  label="Password"
                  extra={
                    <>
                      <div className="password-field-label">
                        <span></span>
                        <div className="text-right" style={{ marginBottom: 5 }}>
                          <Link to={routes.FORGOT_PASSWORD.path}>
                            Forgot Password ?
                          </Link>
                        </div>
                      </div>
                    </>
                  }
                  rules={[{ required: true }]}
                >
                  <Input.Password
                    placeholder="Enter your password"
                    disabled={loading}
                    size="large"
                  />
                </Form.Item>

                <Form.Item noStyle>
                  <Button
                    loading={loading}
                    type="primary"
                    htmlType="submit"
                    block
                    className="mt10"
                    size="large"
                  >
                    Continue to Dashboard
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
}

export default Login;
