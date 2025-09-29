import React, { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import Swal from "sweetalert2";
import { addCity, updateCity } from "../../../Services/cityService";

/**
 * @description CityAddEditModal component for adding and editing cities.
 * This component provides a modal interface for users to input city information,
 * @param {boolean} show - Controls the visibility of the modal.
 * @param {function} handleClose - Function to close the modal.
 */
const CityAddEditModal = ({ show, handleClose, fetchCity, editData }) => {
    const [formData, setFormData] = useState({
        cityName: "",
        stateName: "",
        countryName: ""
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (editData) {
            setFormData({ ...editData });
        } else {
            setFormData({
                cityName: "",
                stateName: "",
                countryName: ""
            });
        }
    }, [editData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const operation = editData
            ? updateCity(editData.id, formData)
            : addCity(formData);

        operation
            .then(() => {
                Swal.fire("Success", editData ? "City updated successfully" : "City added successfully", "success");
                handleClose();
                fetchCity();
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                Swal.fire("Error", "Failed to save city", "error");
                setLoading(false);
            });
    };


    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>{editData ? "Edit City" : "Add City"}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group className="mb-3" controlId="cityName">
                        <Form.Label>City Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="cityName"
                            value={formData.cityName}
                            onChange={handleChange}
                            required
                            minLength={2}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="stateName">
                        <Form.Label>State Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="stateName"
                            value={formData.stateName}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="countryName">
                        <Form.Label>Country Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="countryName"
                            value={formData.countryName}
                            onChange={handleChange}
                            required
                            minLength={2}
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="outline-secondary" onClick={handleClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="outline-primary" disabled={loading}>
                        {loading ? "Saving..." : editData ? "Update" : "Save"}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default CityAddEditModal;
