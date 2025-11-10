import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, changeUserRole } from "../store/slice/userSlice";
import { Table, Select, Input, Tabs, Modal, Descriptions, Button } from "antd";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const { Option } = Select;
const { Search } = Input;

export default function UserManagement() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector(state => state.users);
  const [roleFilter, setRoleFilter] = useState(""); // tab role filter
  const [searchText, setSearchText] = useState("");
  const [selectedUser, setSelectedUser] = useState(null); // For modal
  const [modalVisible, setModalVisible] = useState(false);

  const roles = ["admin", "customer",];

  useEffect(() => {
    dispatch(fetchUsers({ role: roleFilter, search: searchText }));
  }, [dispatch, roleFilter, searchText]);

  const handleRoleChange = (userId, newRole) => {
    dispatch(changeUserRole({ userId, role: newRole }));
  };

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setModalVisible(true);
  };
  const exportToExcel = () => {
    if (!list || list.length === 0) return;

    // Map data to clean object
    const data = list.map(user => ({
      ID: user.id,
      Username: user.username,
      Email: user.email,
      Phone: user.phone,
      Role: user.role,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "users.xlsx");
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Username", dataIndex: "username", key: "username" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role, record) => (
        <Select value={role} onChange={(val) => handleRoleChange(record.id, val)} style={{ width: 150 }}>
          {roles.map(r => (
            <Option key={r} value={r}>{r}</Option>
          ))}
        </Select>
      )
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button type="link" onClick={() => handleViewDetails(record)}>
          View Details
        </Button>
      )
    }
  ];

  return (
    <div className="px-[20px]">
      <h2>User Management</h2>

      <Tabs
        defaultActiveKey=""
        onChange={setRoleFilter}
        items={[
          { key: "", label: "All" },
          ...roles.map(r => ({ key: r, label: r })),
        ]}
      />

      <div className="flex justify-between items-center mb-4">
        <Search
          placeholder="Search by username/email/phone"
          style={{ width: 300 }}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
        />
        <Button type="primary" onClick={exportToExcel}>
          Export to Excel
        </Button>
      </div>


      <Table
        columns={columns}
        dataSource={list}
        loading={loading}
        rowKey="id"
      />

      {/* Modal for full details */}
      <Modal
        title="User Details"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        {selectedUser && (
          <Descriptions bordered column={1}>
            <Descriptions.Item label="ID">{selectedUser.id}</Descriptions.Item>
            <Descriptions.Item label="Username">{selectedUser.username}</Descriptions.Item>
            <Descriptions.Item label="Email">{selectedUser.email}</Descriptions.Item>
            <Descriptions.Item label="Phone">{selectedUser.phone}</Descriptions.Item>
            <Descriptions.Item label="Role">{selectedUser.role}</Descriptions.Item>
            {/* You can add more fields here if needed */}
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}
