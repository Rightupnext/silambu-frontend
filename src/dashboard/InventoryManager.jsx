import React, { useEffect, useState } from "react";
import {
  Button,
  Table,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Row,
  Col,
  Tag,
  Popconfirm,
  Checkbox,
  DatePicker,
  Image,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  updateProduct,
  PermanantlydeleteProduct,
  softDeleteProduct,
  restoreProduct,
} from "../store/slice/productSlice";
import dayjs from "dayjs";
import { fetchCategories } from "../store/slice/categorySlice";
const { Option } = Select;
const { RangePicker } = DatePicker;
const colorOptions = [
  "Black",
  "White",
  "Grey",
  "Silver",
  "Red",
  "Maroon",
  "Pink",
  "HotPink",
  "Coral",
  "Orange",
  "Gold",
  "Yellow",
  "Lime",
  "Green",
  "Olive",
  "SeaGreen",
  "Teal",
  "Turquoise",
  "Cyan",
  "SkyBlue",
  "Blue",
  "RoyalBlue",
  "Navy",
  "Indigo",
  "Purple",
  "Violet",
  "Magenta",
  "Brown",
  "Chocolate",
  "Tan",
  "Khaki",
];

const sizeOptions = [
  // "XS", "S"
  , "M", "L", "XL", "XXL"];

const InventoryManager = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.category);
  const { products, loading } = useSelector((state) => state.product);
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]); // new images
  const [existingImages, setExistingImages] = useState([]); // old images
  const [imagePreviews, setImagePreviews] = useState([]); // for preview
  const [searchText, setSearchText] = useState("");

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products?.data?.filter((product) => {
    const normalizedSearch = searchText.toLowerCase().replace(/\s+/g, "");
    const normalize = (str) => str?.toLowerCase().replace(/\s+/g, "") || "";
    return (
      normalize(product.product_name).includes(normalizedSearch) ||
      normalize(product.product_code).includes(normalizedSearch) ||
      normalize(product.category).includes(normalizedSearch) ||
      normalize(product.trend).includes(normalizedSearch)
    );
  });

  const openModal = (record = null) => {
    if (record) {
      // Existing images
      setExistingImages(record.images || []);
      const previews =
        record.images?.map((img) => `${backendUrl}/uploads/${img}`) || [];
      setImagePreviews(previews);

      // ✅ Safe handling of offerExpiry
      let offerRange = [];
      if (record.offerExpiry) {
        let parsed = record.offerExpiry;

        if (typeof parsed === "string") {
          try {
            // Try to parse as JSON string
            parsed = JSON.parse(parsed);
          } catch {
            // Fallback: assume comma-separated string
            parsed = record.offerExpiry.split(",");
          }
        }

        // Ensure array
        if (!Array.isArray(parsed)) {
          parsed = [parsed];
        }

        // Convert all to dayjs
        offerRange = parsed.map((d) => dayjs(d && d.trim ? d.trim() : d));
      }

      // Set form values
      form.setFieldsValue({
        ...record,
        offerExpiry:
          Array.isArray(offerRange) && offerRange.every((d) => d.isValid())
            ? offerRange
            : undefined,
      });
      setEditId(record.id);
      setSelectedFiles([]);
    } else {
      form.resetFields();
      setEditId(null);
      setSelectedFiles([]);
      setExistingImages([]);
      setImagePreviews([]);
    }
    setIsModalOpen(true);
  };

  const handleSoftDelete = (id) => {
    dispatch(softDeleteProduct(id));
  };

  const handleRestore = (id) => {
    dispatch(restoreProduct(id));
  };

  const handlePermanentDelete = (id) => {
    dispatch(PermanantlydeleteProduct(id));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + selectedFiles.length + existingImages.length > 5) {
      Modal.error({
        title: "Upload limit reached",
        content: "You can upload up to 5 images only.",
      });
      e.target.value = "";
      return;
    }

    const validFiles = [];
    const previews = [];

    files.forEach((file) => {
      if (file.size > 5 * 1024 * 1024) {
        Modal.error({
          title: "File too large",
          content: `${file.name} exceeds 5MB.`,
        });
      } else {
        validFiles.push(file);
        previews.push(URL.createObjectURL(file));
      }
    });

    setSelectedFiles((prev) => [...prev, ...validFiles]);
    setImagePreviews((prev) => [...prev, ...previews]);
    e.target.value = "";
  };

  const removeImage = (index) => {
    if (index < existingImages.length) {
      setExistingImages((prev) => prev.filter((_, i) => i !== index));
    } else {
      const newIndex = index - existingImages.length;
      setSelectedFiles((prev) => prev.filter((_, i) => i !== newIndex));
    }
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const onFinish = (values) => {
    const formData = new FormData();

    // Basic product fields
    formData.append("product_name", values.product_name);
    formData.append("product_code", values.product_code || "");
    formData.append("category", values.category || "");
    formData.append("description", values.description || "");
    formData.append("price", values.price);
    formData.append("discount", values.discount || 0);
    formData.append("Bulk_discount", values.Bulk_discount ? 1 : 0);
    formData.append("trend", values.trend || "regular");

    // Offer expiry
    const offerExpiry =
      Array.isArray(values.offerExpiry) && values.offerExpiry.length === 2
        ? values.offerExpiry.map((d) => dayjs(d).toISOString()).join(",")
        : "";
    formData.append("offerExpiry", offerExpiry);

    // ✅ New images (binary) — MUST match Multer field name "images"
    selectedFiles.forEach((file) => {
      formData.append("images", file); // <-- changed from "newImages" to "images"
    });

    // ✅ Existing images (names only)
    formData.append("existingImages", JSON.stringify(existingImages));

    // Variants
    formData.append("variants", JSON.stringify(values.variants || []));

    // Dispatch
    if (editId) {
      dispatch(updateProduct({ id: editId, data: formData }));
    } else {
      dispatch(addProduct(formData));
    }

    setIsModalOpen(false);
    setSelectedFiles([]);
    setExistingImages([]);
    setImagePreviews([]);
  };

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Product Name", dataIndex: "product_name" },
    { title: "Category", dataIndex: "category" },
    { title: "Product Code", dataIndex: "product_code" },
    { title: "Price", dataIndex: "price" },
    { title: "Discount (%)", dataIndex: "discount" },
    { title: "Trend", dataIndex: "trend" },
    {
      title: "Variants",
      dataIndex: "variants",
      render: (variants) => (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "8px",
              fontSize: 14,
              fontWeight: 600,
              padding: "8px",
              backgroundColor: "#f0f0f0",
              border: "1px solid #d9d9d9",
              borderRadius: "4px",
            }}
          >
            <span>Color</span>
            <span>Size</span>
            <span>Qty</span>
          </div>

          {variants?.map((v, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "8px",
                fontSize: 14,
                border: "1px solid #d9d9d9",
                padding: "8px",
                borderRadius: "4px",
                backgroundColor: "#fafafa",
              }}
            >
              <span style={{ color: v.color?.toLowerCase(), fontWeight: 500 }}>
                {v.color?.charAt(0).toUpperCase() +
                  v.color?.slice(1).toLowerCase()}
              </span>
              <span>{Array.isArray(v.size) ? v.size.join(", ") : v.size}</span>
              <span>{v.quantity}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => {
        if (record.is_deleted) {
          // Show restore & permanent delete for soft-deleted products
          return (
            <>
              <Popconfirm
                title="Are you sure to restore this product?"
                onConfirm={() => handleRestore(record.id)}
                okText="Yes"
                cancelText="No"
              >
                <Button type="link">Restore</Button>
              </Popconfirm>

              <Popconfirm
                title="Are you sure to permanently delete this product?"
                onConfirm={() => handlePermanentDelete(record.id)}
                okText="Yes"
                cancelText="No"
              >
                <Button danger type="link">
                  Delete Permanently
                </Button>
              </Popconfirm>
            </>
          );
        } else {
          // Default action: soft delete
          return (
            <>
              <Button onClick={() => openModal(record)} type="link">
                Edit
              </Button>
              <Popconfirm
                title="Are you sure to delete this product?"
                onConfirm={() => handleSoftDelete(record.id)}
                okText="Yes"
                cancelText="No"
              >
                <Button danger type="link">
                  Delete
                </Button>
              </Popconfirm>
            </>
          );
        }
      },
    },
  ];

  return (
    <div>
      <div className="flex w-full justify-between p-4">
        <Button
          type="primary"
          onClick={() => openModal()}
          style={{
            marginBottom: 16,
            marginTop: 12,
            marginLeft: 12,
            backgroundColor: "black",
            color: "white",
            padding: "20px",
          }}
        >
          Add Product
        </Button>
        <Input
          placeholder="Search by product name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300, marginLeft: 12, marginBottom: 16 }}
        />
      </div>
      <Table
        dataSource={filteredProducts}
        rowKey="id"
        columns={columns}
        loading={loading}
        bordered
      />

      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        title={editId ? "Edit Product" : "Add Product"}
        onOk={() => form.submit()}
        width={900}
      >
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="product_name"
                label="Product Name"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="product_code" label="Product Code">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="category" label="Category">
                <Select placeholder="Select category">
                  {categories?.data?.map((item) => (
                    <Option key={item.id} value={item.category_name}>
                      {item.category_name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Image Upload */}
            <Col span={12}>
              <Form.Item label="Upload Images (max 5)">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                />
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    marginTop: 10,
                  }}
                >
                  {imagePreviews.map((src, index) => (
                    <div key={index} style={{ position: "relative" }}>
                      <Image
                        src={src}
                        alt={`Preview-${index}`}
                        style={{
                          width: 100,
                          height: 100,
                          objectFit: "cover",
                          border: "1px solid #ddd",
                          borderRadius: 6,
                        }}
                      />
                      <Button
                        danger
                        size="small"
                        style={{
                          position: "absolute",
                          top: 2,
                          right: 2,
                          padding: "0 6px",
                          borderRadius: "50%",
                        }}
                        onClick={() => removeImage(index)}
                      >
                        X
                      </Button>
                    </div>
                  ))}
                </div>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="description" label="Description">
                <Input.TextArea rows={8} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="price"
                label="Price"
                rules={[{ required: true }]}
              >
                <InputNumber style={{ width: "100%" }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="discount" label="Discount (%)">
                <InputNumber min={0} max={100} style={{ width: "100%" }} />
              </Form.Item>
            </Col>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="trend" label="Trend" style={{ width: 240 }}>
                  <Select>
                    <Option value="new">New</Option>
                    <Option value="bestseller">Bestseller</Option>
                    <Option value="regular">Regular</Option>
                  </Select>
                </Form.Item>
              </Col>
              {/* <Col span={10}>
                <Form.Item name="offerExpiry" label="Offer Expiry Date Range">
                  <RangePicker showTime style={{ width: "100%" }} />
                </Form.Item>
              </Col> */}
              {/* <Col span={6}>
                <Form.Item
                  name="Bulk_discount"
                  valuePropName="checked"
                  label="Bulk Discount"
                  style={{ marginTop: 1, width: 240, marginLeft: 44 }}
                >
                  <Checkbox style={{ transform: "scale(2.5)" }} />
                </Form.Item>
              </Col> */}
            </Row>
          </Row>

          <Form.List name="variants">
            {(fields, { add, remove }) => (
              <div>
                {fields.map(({ key, name }) => (
                  <Space
                    key={key}
                    style={{
                      display: "flex",
                      marginBottom: 8,
                      flexWrap: "wrap",
                      width: "100%",
                    }}
                    align="baseline"
                  >
                    <Form.Item
                      name={[name, "color"]}
                      rules={[{ required: true, message: "Select a color" }]} initialValue='White'
                    >
                      <Select placeholder="Select color" style={{ width: 160 }} disabled>
                        {colorOptions.map((color) => (
                          <Option key={color} value={color}>
                            <Tag
                              color={color}
                              style={{ textTransform: "capitalize" }}
                            >
                              {color}
                            </Tag>
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>

                    <Form.Item
                      name={[name, "size"]}
                      rules={[{ required: true, message: "Select size(s)" }]}
                    >
                      <Select
                        // mode="multiple"
                        placeholder="Size"
                        style={{ width: 200 }}
                      >
                        {sizeOptions.map((size) => (
                          <Option key={size} value={size}>
                            {size}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>

                    <Form.Item
                      name={[name, "quantity"]}
                      rules={[{ required: true, message: "Enter quantity" }]}
                    >
                      <InputNumber placeholder="Qty" />
                    </Form.Item>

                    <Button onClick={() => remove(name)} danger type="text">
                      Remove
                    </Button>
                  </Space>
                ))}

                <Form.Item>
                  <Button onClick={() => add()} type="dashed" block>
                    + Add Variant
                  </Button>
                </Form.Item>
              </div>
            )}
          </Form.List>
        </Form>
      </Modal>
    </div>
  );
};

export default InventoryManager;
