import React, { useContext, useEffect, useState } from "react";
import { Form, Input, Button, Typography, message, Flex } from "antd";
// import logo from "../../images/infotainment-repair-logo-red.png";
import requests from "../../utilities/api";
import endpoints from "../../constants/endpoints";
// import Cookies from "js-cookie";
import { UserContext } from "../../contexts/user";
import { Link, useNavigate } from "react-router-dom";
import routes from "../../constants/routes";

function ForgotPassword(props) {
  let api = requests();
  const [loading, setLoading] = useState(false);
  const userContext = useContext(UserContext);
  const navigate = useNavigate();
  const [formRef] = Form.useForm();
  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      let result = await api.post(
        endpoints.forgot_password,
        {
          email: values.email,
        },
        {
          headers: {
            Accept: "application/json",
          },
        }
      );
      message.success(result.message);
      navigate(routes.LOGIN.path);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };
  useEffect(() => {
    if (userContext.status === "loggedin") {
      navigate(routes.USERS.path);
    }
  }, [userContext, navigate]);
  return (
    <>
      <div className='login-container'>
        <div className='login-card'>
          <div>
            {/* <Flex justify="center" align="center"><img src={logo} alt="logo" className="img-fluid" style={{ maxWidth: 120}}></img></Flex> */}
            <Typography.Title level={3} className='mb0'>
              Forgot your password?
            </Typography.Title>
            <Typography.Text type='secondary'>
              We’ll email instructions on how to reset it
            </Typography.Text>
          </div>
          <Form
            layout='vertical'
            className='mt30'
            onFinish={handleSubmit}
            form={formRef}
          >
            <Form.Item
              name='email'
              label='Email Address'
              rules={[{ required: true }, {
                type: "email",
                message: "Please enter a valid email!",
              },]}
            >
              <Input
                placeholder='Enter your email address'
                size='large'
                disabled={loading}
              />
            </Form.Item>

            <Form.Item noStyle>
              <Button
                loading={loading}
                type='primary'
                htmlType='submit'
                block
                className='mt10'
                size='large'
              >
                Send Reset Link
              </Button>
            </Form.Item>
            <div className='text-center' style={{ marginTop: 25 }}>
              <Link to={routes.LOGIN.path}>
                <Flex align='center' justify='center'>
                  <i
                    className='ri-arrow-left-line'
                    style={{ marginRight: 5 }}
                  ></i>
                  Back to Login
                </Flex>
              </Link>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}

export default ForgotPassword;
