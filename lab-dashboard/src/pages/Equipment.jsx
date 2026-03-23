

import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Modal,
  Button,
  Form,
  Table,
  Badge,
  Card,
  Row,
  Col,
  Alert,
} from "react-bootstrap";

function Equipment() {
  const API = "http://127.0.0.1:8000/equipment";

  const initialForm = {
    equipmentName: "",
    labName: "",
    category: "",
    quantity: "",
    condition: "Good",
    purchaseDate: "",
    status: "Available",
  };

  const [equipmentList, setEquipmentList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLab, setFilterLab] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [formData, setFormData] = useState(initialForm);
  const [selectedEquipment, setSelectedEquipment] = useState(null);

  const [loading, setLoading] = useState(false);

  // ----------------------------
  // Helpers
  // ----------------------------
  const resetForm = () => {
    setFormData(initialForm);
    setSelectedEquipment(null);
  };

  const normalizeItem = (item, index = 0) => {
    const qty = Number(item?.quantity ?? item?.equipmentCount ?? 0);

    return {
      _id: item?._id || item?.id || `temp-${Date.now()}-${index}`,
      equipmentName: item?.equipmentName || "Unknown Equipment",
      labName: item?.labName || "Unknown Lab",
      category: item?.category || "General",
      quantity: isNaN(qty) ? 0 : qty,
      condition: item?.condition || "Good",
      purchaseDate: item?.purchaseDate || "",
      status:
        item?.status ||
        (qty < 5 ? "Low Stock" : "Available"),
    };
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Available":
        return "success";
      case "In Use":
        return "primary";
      case "Maintenance":
        return "warning";
      case "Low Stock":
        return "danger";
      default:
        return "secondary";
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    try {
      return new Date(date).toLocaleDateString("en-IN");
    } catch {
      return date;
    }
  };

  // ----------------------------
  // API Calls
  // ----------------------------
  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API);

      if (Array.isArray(res.data)) {
        const normalized = res.data.map((item, index) => normalizeItem(item, index));
        setEquipmentList(normalized);
      } else {
        setEquipmentList([]);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
      setEquipmentList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  // ----------------------------
  // Derived Data
  // ----------------------------
  const uniqueLabs = useMemo(() => {
    const labs = [...new Set(equipmentList.map((item) => item.labName))];
    return ["All", ...labs];
  }, [equipmentList]);

  const filteredEquipment = useMemo(() => {
    return equipmentList.filter((item) => {
      const matchesSearch =
        item.equipmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.labName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesLab = filterLab === "All" || item.labName === filterLab;
      const matchesStatus = filterStatus === "All" || item.status === filterStatus;

      return matchesSearch && matchesLab && matchesStatus;
    });
  }, [equipmentList, searchTerm, filterLab, filterStatus]);

  const totalEquipmentTypes = equipmentList.length;
  const totalLabs = new Set(equipmentList.map((item) => item.labName)).size;
  const availableEquipment = equipmentList.filter(
    (item) => item.status === "Available" || item.quantity >= 5
  ).length;
  const lowStockItems = equipmentList.filter((item) => item.quantity < 5);

  // ----------------------------
  // Form Handlers
  // ----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "quantity") {
      const qty = Number(value);
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        status:
          prev.status === "Available" || prev.status === "Low Stock"
            ? qty < 5
              ? "Low Stock"
              : "Available"
            : prev.status,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ----------------------------
  // Add Equipment
  // ----------------------------
  const handleAdd = async () => {
    const {
      equipmentName,
      labName,
      category,
      quantity,
      condition,
      purchaseDate,
      status,
    } = formData;

    if (
      !equipmentName.trim() ||
      !labName.trim() ||
      !category.trim() ||
      quantity === "" ||
      !condition ||
      !purchaseDate ||
      !status
    ) {
      alert("Please fill all fields");
      return;
    }

    const finalStatus = Number(quantity) < 5 ? "Low Stock" : status;

    const newEquipment = {
      equipmentName: equipmentName.trim(),
      labName: labName.trim(),
      category: category.trim(),
      quantity: Number(quantity),
      condition,
      purchaseDate,
      status: finalStatus,
    };

    try {
      const res = await axios.post(API, newEquipment);

      const addedItem =
        res.data && (res.data._id || res.data.equipmentName)
          ? normalizeItem(res.data)
          : {
              ...newEquipment,
              _id: `temp-${Date.now()}`,
            };

      setEquipmentList((prev) => [...prev, addedItem]);
      setShowAddModal(false);
      resetForm();
    } catch (error) {
      console.log("Add Error:", error);

      // fallback UI update even if backend returns unexpected response
      const fallbackItem = {
        ...newEquipment,
        _id: `temp-${Date.now()}`,
      };
      setEquipmentList((prev) => [...prev, fallbackItem]);

      setShowAddModal(false);
      resetForm();
      alert("Added in UI (backend response issue or save error). Check backend once.");
    }
  };

  // ----------------------------
  // Open Edit Modal
  // ----------------------------
  const openEditModal = (item) => {
    setSelectedEquipment(item);
    setFormData({
      equipmentName: item.equipmentName || "",
      labName: item.labName || "",
      category: item.category || "",
      quantity: item.quantity ?? "",
      condition: item.condition || "Good",
      purchaseDate: item.purchaseDate || "",
      status: item.status || "Available",
    });
    setShowEditModal(true);
  };

  // ----------------------------
  // Update Equipment
  // ----------------------------
  const handleUpdate = async () => {
    if (!selectedEquipment?._id) {
      alert("Invalid equipment selected");
      return;
    }

    const {
      equipmentName,
      labName,
      category,
      quantity,
      condition,
      purchaseDate,
      status,
    } = formData;

    if (
      !equipmentName.trim() ||
      !labName.trim() ||
      !category.trim() ||
      quantity === "" ||
      !condition ||
      !purchaseDate ||
      !status
    ) {
      alert("Please fill all fields");
      return;
    }

    const finalStatus = Number(quantity) < 5 ? "Low Stock" : status;

    const updatedEquipment = {
      ...selectedEquipment,
      equipmentName: equipmentName.trim(),
      labName: labName.trim(),
      category: category.trim(),
      quantity: Number(quantity),
      condition,
      purchaseDate,
      status: finalStatus,
    };

    try {
      const res = await axios.put(`${API}/${selectedEquipment._id}`, updatedEquipment);

      const finalUpdated =
        res.data && (res.data._id || res.data.equipmentName)
          ? normalizeItem(res.data)
          : updatedEquipment;

      setEquipmentList((prev) =>
        prev.map((item) =>
          item._id === selectedEquipment._id ? finalUpdated : item
        )
      );

      setShowEditModal(false);
      resetForm();
    } catch (error) {
      console.log("Update Error:", error);

      // fallback UI update
      setEquipmentList((prev) =>
        prev.map((item) =>
          item._id === selectedEquipment._id ? updatedEquipment : item
        )
      );

      setShowEditModal(false);
      resetForm();
      alert("Updated in UI (backend response issue or save error). Check backend once.");
    }
  };

  // ----------------------------
  // Delete Equipment
  // ----------------------------
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this equipment?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/${id}`);
      setEquipmentList((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.log("Delete Error:", error);

      // fallback UI delete
      setEquipmentList((prev) => prev.filter((item) => item._id !== id));
      alert("Deleted in UI (backend response issue or delete error). Check backend once.");
    }
  };

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h3 className="fw-bold mb-1">Lab Equipment Management</h3>
          <p className="text-muted mb-0">
            Manage lab inventory, track stock, and maintain equipment records.
          </p>
        </div>

        <Button
          onClick={() => {
            resetForm();
            setShowAddModal(true);
          }}
          style={{
            backgroundColor: "#198754",
            borderColor: "#198754",
            borderRadius: "10px",
            padding: "10px 18px",
            fontWeight: "600",
          }}
        >
          + Add Equipment
        </Button>
      </div>

      {/* Summary Cards */}
      <Row className="mb-4 g-3">
        <Col md={3} sm={6}>
          <Card
            className="shadow-sm border-0 h-100"
            style={{ borderRadius: "16px" }}
          >
            <Card.Body>
              <h6 className="text-muted">Total Equipment Types</h6>
              <h3 className="fw-bold mb-0">{totalEquipmentTypes}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card
            className="shadow-sm border-0 h-100"
            style={{ borderRadius: "16px" }}
          >
            <Card.Body>
              <h6 className="text-muted">Total Labs</h6>
              <h3 className="fw-bold mb-0">{totalLabs}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card
            className="shadow-sm border-0 h-100"
            style={{ borderRadius: "16px" }}
          >
            <Card.Body>
              <h6 className="text-muted">Available Equipment</h6>
              <h3 className="fw-bold text-success mb-0">{availableEquipment}</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card
            className="shadow-sm border-0 h-100"
            style={{ borderRadius: "16px" }}
          >
            <Card.Body>
              <h6 className="text-muted">Low Stock Equipment</h6>
              <h3 className="fw-bold text-danger mb-0">{lowStockItems.length}</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Alert
          variant="danger"
          className="shadow-sm border-0 mb-4"
          style={{ borderRadius: "14px" }}
        >
          <div className="fw-bold mb-2">⚠ Low Stock Equipment</div>
          <div className="d-flex flex-wrap gap-2">
            {lowStockItems.map((item) => (
              <Badge key={item._id} bg="danger" className="p-2">
                {item.equipmentName} ({item.labName}) - Qty: {item.quantity}
              </Badge>
            ))}
          </div>
        </Alert>
      )}

      {/* Filters */}
      <Card
        className="shadow-sm border-0 mb-4"
        style={{ borderRadius: "16px" }}
      >
        <Card.Body>
          <Row className="g-3">
            <Col md={5}>
              <Form.Control
                type="text"
                placeholder="Search by equipment name or lab name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ borderRadius: "10px" }}
              />
            </Col>

            <Col md={3}>
              <Form.Select
                value={filterLab}
                onChange={(e) => setFilterLab(e.target.value)}
                style={{ borderRadius: "10px" }}
              >
                {uniqueLabs.map((lab, index) => (
                  <option key={index} value={lab}>
                    {lab}
                  </option>
                ))}
              </Form.Select>
            </Col>

            <Col md={3}>
              <Form.Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                style={{ borderRadius: "10px" }}
              >
                <option value="All">All Status</option>
                <option value="Available">Available</option>
                <option value="In Use">In Use</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Low Stock">Low Stock</option>
              </Form.Select>
            </Col>

            <Col md={1} className="d-grid">
              <Button
                variant="secondary"
                onClick={() => {
                  setSearchTerm("");
                  setFilterLab("All");
                  setFilterStatus("All");
                }}
                style={{ borderRadius: "10px" }}
              >
                Reset
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Table Section */}
      <Card
        className="shadow-sm border-0"
        style={{ borderRadius: "16px" }}
      >
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h5 className="fw-bold mb-0">Equipment Inventory</h5>
            <Badge bg="dark" className="p-2">
              Showing {filteredEquipment.length} item(s)
            </Badge>
          </div>

          {loading ? (
            <div className="text-center py-4">
              <p className="text-muted mb-0">Loading equipment data...</p>
            </div>
          ) : filteredEquipment.length > 0 ? (
            <div className="table-responsive">
              <Table hover className="align-middle mb-0">
                <thead style={{ backgroundColor: "#f8f9fa" }}>
                  <tr>
                    <th>S.No</th>
                    <th>Equipment Name</th>
                    <th>Lab Name</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Condition</th>
                    <th>Purchase Date</th>
                    <th>Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEquipment.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{item.equipmentName}</td>
                      <td>{item.labName}</td>
                      <td>{item.category}</td>
                      <td>{item.quantity}</td>
                      <td>{item.condition}</td>
                      <td>{formatDate(item.purchaseDate)}</td>
                      <td>
                        <Badge bg={getStatusBadge(item.status)} className="px-3 py-2">
                          {item.status}
                        </Badge>
                      </td>
                      <td className="text-center">
                        <div className="d-flex justify-content-center gap-2 flex-wrap">
                          <Button
                            variant="warning"
                            size="sm"
                            onClick={() => openEditModal(item)}
                            style={{ borderRadius: "8px", minWidth: "70px" }}
                          >
                            Edit
                          </Button>

                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDelete(item._id)}
                            style={{ borderRadius: "8px", minWidth: "70px" }}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-5">
              <h5 className="text-muted">No equipment data available</h5>
              <p className="text-muted mb-0">
                Click <strong>Add Equipment</strong> to create your first inventory record.
              </p>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Add Equipment Modal */}
      <Modal
        show={showAddModal}
        onHide={() => {
          setShowAddModal(false);
          resetForm();
        }}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Equipment</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Equipment Name</Form.Label>
                <Form.Control
                  type="text"
                  name="equipmentName"
                  value={formData.equipmentName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Lab Name</Form.Label>
                <Form.Control
                  type="text"
                  name="labName"
                  value={formData.labName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Category</Form.Label>
                <Form.Control
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Hardware, Device, Networking"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Quantity</Form.Label>
                <Form.Control
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="0"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Condition</Form.Label>
                <Form.Select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                >
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Poor">Poor</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Purchase Date</Form.Label>
                <Form.Control
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Available">Available</option>
                  <option value="In Use">In Use</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Low Stock">Low Stock</option>
                </Form.Select>
                <Form.Text className="text-muted">
                  If quantity is less than 5, status will automatically become Low Stock.
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setShowAddModal(false);
              resetForm();
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={handleAdd}
            style={{
              backgroundColor: "#198754",
              borderColor: "#198754",
            }}
          >
            Add Equipment
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Equipment Modal */}
      <Modal
        show={showEditModal}
        onHide={() => {
          setShowEditModal(false);
          resetForm();
        }}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Equipment</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Equipment Name</Form.Label>
                <Form.Control
                  type="text"
                  name="equipmentName"
                  value={formData.equipmentName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Lab Name</Form.Label>
                <Form.Control
                  type="text"
                  name="labName"
                  value={formData.labName}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Category</Form.Label>
                <Form.Control
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Quantity</Form.Label>
                <Form.Control
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="0"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Condition</Form.Label>
                <Form.Select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                >
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Poor">Poor</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Purchase Date</Form.Label>
                <Form.Control
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Available">Available</option>
                  <option value="In Use">In Use</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Low Stock">Low Stock</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setShowEditModal(false);
              resetForm();
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={handleUpdate}
            style={{
              backgroundColor: "#0d6efd",
              borderColor: "#0d6efd",
            }}
          >
            Update Equipment
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Equipment;