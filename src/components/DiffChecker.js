import React from 'react';
import { Modal, Row, Col, Card, Tag, Button, Typography, Space, Alert } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const DiffChecker = ({ 
  visible, 
  onClose, 
  diffData, 
  onApprove, 
  onReject, 
  loading = false 
}) => {
  if (!diffData) return null;

  const { current, pending, changes } = diffData;

  // The changes field contains the pendingChanges object with this structure:
  // {
  //   requestedBy: userId,
  //   requestedAt: date,
  //   changes: [...], // This is the actual array of changes
  //   requestedByUser: userName
  // }
  
  // Extract the changes array from the pendingChanges object
  const changesArray = changes?.changes || [];
  const requestedByUser = changes?.requestedByUser || 'Unknown';
  const requestedAt = changes?.requestedAt;

  // Format pageData for better readability
  const formatPageData = (data) => {
    if (!data) return 'No data';
    
    try {
      // If it's already a string, try to parse it
      const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
      
      // Format the object with proper indentation and structure
      return JSON.stringify(parsedData, null, 2);
    } catch (error) {
      // If parsing fails, return as is
      return typeof data === 'object' ? JSON.stringify(data, null, 2) : String(data);
    }
  };

  // Render pageData comparison in a more readable format
  const renderPageDataComparison = () => {
    const currentPageData = current?.pageData;
    const pendingPageData = pending?.pageData;

    if (!pendingPageData) return null;

    return (
      <Card title="Page Content Changes" size="small" style={{ marginTop: 16 }}>
        <Row gutter={16}>
          <Col span={12}>
            <Card title="Current Content" size="small" style={{ borderColor: '#52c41a' }}>
              <div style={{ 
                maxHeight: '400px', 
                overflowY: 'auto',
                backgroundColor: '#f6ffed',
                padding: '12px',
                borderRadius: '4px',
                fontFamily: 'monospace',
                fontSize: '12px',
                whiteSpace: 'pre-wrap'
              }}>
                {formatPageData(currentPageData)}
              </div>
            </Card>
          </Col>
          
          <Col span={12}>
            <Card title="Pending Content" size="small" style={{ borderColor: '#faad14' }}>
              <div style={{ 
                maxHeight: '400px', 
                overflowY: 'auto',
                backgroundColor: '#fff7e6',
                padding: '12px',
                borderRadius: '4px',
                fontFamily: 'monospace',
                fontSize: '12px',
                whiteSpace: 'pre-wrap'
              }}>
                {formatPageData(pendingPageData)}
              </div>
            </Card>
          </Col>
        </Row>
      </Card>
    );
  };

  const renderApprovalActions = () => (
    <div style={{ textAlign: 'center', marginTop: 24 }}>
      <Space size="large">
        <Button
          type="primary"
          icon={<CheckCircleOutlined />}
          size="large"
          onClick={() => onApprove()}
          loading={loading}
        >
          Approve Changes
        </Button>
        <Button
          danger
          icon={<CloseCircleOutlined />}
          size="large"
          onClick={() => onReject()}
          loading={loading}
        >
          Reject Changes
        </Button>
      </Space>
    </div>
  );

  // Debug logging to help understand the data structure
  console.log('DiffChecker diffData:', diffData);
  console.log('Changes object:', changes);
  console.log('Changes array:', changesArray);

  return (
    <Modal
      title={
        <div>
          <Title level={4} style={{ margin: 0 }}>
            <ClockCircleOutlined style={{ color: '#faad14', marginRight: 8 }} />
            Review Pending Changes
          </Title>
          <Text type="secondary">Review and approve or reject the proposed changes</Text>
        </div>
      }
      open={visible}
      onCancel={onClose}
      width={1200}
      footer={null}
      destroyOnClose
    >
      <div style={{ maxHeight: '80vh', overflowY: 'auto' }}>
        {/* Summary Alert */}
        <Alert
          message={`${changesArray.length} changes pending approval`}
          description={`Requested by: ${requestedByUser} on ${requestedAt ? new Date(requestedAt).toLocaleString() : 'Unknown time'}`}
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
        />

        {/* Changes Summary */}
        {changesArray.length > 0 && (
          <Card title="Changes Summary" size="small" style={{ marginBottom: 16 }}>
            <Row gutter={[16, 8]}>
              {changesArray.map((change, index) => (
                <Col span={24} key={index}>
                  <Tag color="blue">{typeof change === 'string' ? change : JSON.stringify(change)}</Tag>
                </Col>
              ))}
            </Row>
          </Card>
        )}

        {/* Page Data Comparison - Main Focus */}
        {renderPageDataComparison()}

        {/* Approval Actions */}
        {renderApprovalActions()}
      </div>
    </Modal>
  );
};

export default DiffChecker; 