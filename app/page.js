"use client";

import React, { useState } from 'react';
import { Typography, Divider, Button, Space, Card, Form, Input, message } from 'antd';

const { Title, Paragraph } = Typography;

const MyProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Irene Djaya',
    description: 'Seorang anak SMK yang mengambil jurusan RPL dan memiliki hobi menulis novel romansa. Merakit kode, merangkai kata. Sedang membangun masa depan di dunia coding sambil menciptakan kisah cinta yang tak lekang dimakan waktu.',
  });

  const [form] = Form.useForm();

  const handleEditToggle = () => {
    setIsEditing(true);
    form.setFieldsValue(profile);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = (values) => {
    setProfile(values);
    setIsEditing(false);
  };

  const handleDelete = () => {
    setProfile({ name: '', description: '' });
  };

  return (
    <div style={{backgroundColor: '#ffe6f0', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <Card style={{ width: 600, padding: 24 }}>
        {!isEditing ? (
          <>
            <Typography>
              <Title level={2}>{profile.name}</Title>
              <Paragraph>{profile.description}</Paragraph>
            </Typography>

            <Divider style={{ borderTop: '1px solid #7f7f7fff' }} />

            <Space>
              <Button type="primary" onClick={handleEditToggle}>Edit</Button>
              <Button type="primary" danger onClick={handleDelete}>Delete</Button>
            </Space>
          </>
        ) : (
          <>
            <Form form={form} layout="vertical" onFinish={handleSave}>
              <Form.Item name="name" label="Nama" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="description" label="Deskripsi" rules={[{ required: true }]}>
                <Input.TextArea rows={4} />
              </Form.Item>

              <Divider style={{ borderTop: '1px solid #7f7f7fff' }} />

              <Space>
                <Button type="primary" htmlType="submit">Save</Button>
                <Button onClick={handleCancel}>Cancel</Button>
              </Space>
            </Form>
          </>
        )}
      </Card>
    </div>
  );
};

export default MyProfile;