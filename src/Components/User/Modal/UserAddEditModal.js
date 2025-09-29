import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import Swal from "sweetalert2";
import { createUser, updateUser } from "../../../UserServices/userService";

/**
 * @description UserAddEditModal component for adding or editing users.
 * It includes form validation for user details such as first name, last name, email, and phone number.
 * @param {Object} props - The component props.
 */
const UserAddEditModal = ({
    show,
    onHide,
    userData,
    setUserData,
    isEditMode,
    selectedUserId,
    refreshUsers,
}) => {
    const handleSave = () => {
        const { firstName, lastName, email, phone } = userData;

        if (!firstName || !lastName || !email || !phone) {
            Swal.fire("Warning", "Please fill in all required fields", "warning");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            Swal.fire("Warning", "Phone number must be 10 digits", "warning");
            return;
        }

        if (isEditMode) {
            updateUser(selectedUserId, userData)
                .then(() => {
                    Swal.fire("Success", "User updated successfully!", "success");
                    onHide();
                    refreshUsers();
                })
                .catch(() => Swal.fire("Error", "Failed to update user", "error"));
        } else {
            createUser(userData)
                .then(() => {
                    Swal.fire("Success", "User added successfully!", "success");
                    onHide();
                    refreshUsers();
                })
                .catch(() => Swal.fire("Error", "Failed to add user", "error"));
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>{isEditMode ? "Edit User" : "Add User"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                            type="text"
                            value={userData.firstName}
                            onChange={(e) =>
                                setUserData({ ...userData, firstName: e.target.value })
                            }
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Middle Name</Form.Label>
                        <Form.Control
                            type="text"
                            value={userData.middleName}
                            onChange={(e) =>
                                setUserData({ ...userData, middleName: e.target.value })
                            }
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control
                            type="text"
                            value={userData.lastName}
                            onChange={(e) =>
                                setUserData({ ...userData, lastName: e.target.value })
                            }
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            value={userData.email}
                            onChange={(e) =>
                                setUserData({ ...userData, email: e.target.value })
                            }
                        />
                    </Form.Group>
                    <Form.Group>
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                            type="text"
                            value={userData.phone}
                            onChange={(e) =>
                                setUserData({ ...userData, phone: e.target.value })
                            }
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                {/* Changed to outline variants */}
                <Button variant="outline-secondary" onClick={onHide}>
                    Cancel
                </Button>
                <Button variant="outline-primary" onClick={handleSave}>
                    {isEditMode ? "Update" : "Save"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default UserAddEditModal;
